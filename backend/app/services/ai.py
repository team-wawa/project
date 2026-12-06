"""스크린샷을 AI로 분석해서 docs/ai-output-format.md 형식의 dict 를 돌려준다."""

import copy
import json
from datetime import datetime, timedelta, timezone

from app import config
from app.prompts import ANALYZE_PROMPT
from app.services.mock import MOCK_RESULT
from app.schemas import AnalyzeResult

KST = timezone(timedelta(hours=9))

# AI가 lead_time 을 안 주거나 이상한 값을 줬을 때 쓰는 기본값 (분)
DEFAULT_LEAD_TIME = {
    "submission": 4320,   # 3일 전
    "payment": 1440,      # 1일 전
    "refund": 2880,       # 2일 전
    "ticketing": 10,      # 10분 전
    "event": 1440,        # 1일 전
    "appointment": 120,   # 2시간 전
    "expiry": 4320,       # 3일 전
    "visit": None,        # 날짜 없는 장소 방문은 알림 없음
    "other": 1440,        # 1일 전
}


def analyze_image(image_bytes: bytes, mime_type: str) -> dict:
    if config.USE_MOCK:
        return copy.deepcopy(MOCK_RESULT)

    # 키가 있을 때만 불러온다 (키 없이도 서버가 뜨게)
    from google import genai
    from google.genai import types

    client = genai.Client(api_key=config.GEMINI_API_KEY)
    today = datetime.now(KST).strftime("%Y-%m-%d (%a)")

    response = client.models.generate_content(
        model=config.GEMINI_MODEL,
        contents=[
            types.Part.from_bytes(data=image_bytes, mime_type=mime_type),
            ANALYZE_PROMPT.format(today=today),
        ],
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=AnalyzeResult,  # 필드 누락·형식 깨짐 방지
        ),
    )

    result = _parse_json(response.text)
    return _normalize(result)


def _parse_json(text: str) -> dict:
    text = (text or "").strip()
    # 혹시 ```json ... ``` 으로 감싸서 오면 벗겨낸다
    if text.startswith("```"):
        text = text.strip("`")
        if text.startswith("json"):
            text = text[4:]
    try:
        return json.loads(text)
    except json.JSONDecodeError as e:
        raise ValueError(f"AI 응답이 JSON 형식이 아닙니다: {e}") from e


def _normalize(result: dict) -> dict:
    """빠진 필드를 채우고 lead_time 기본값을 적용한다."""
    result.setdefault("source", {})
    result.setdefault("actions", [])
    result.setdefault("warnings", [])
    result["source"].setdefault("area_tag", None)

    for action in result["actions"]:
        action_type = action.get("action_type") or "other"
        if action_type not in DEFAULT_LEAD_TIME:
            action_type = "other"
        action["action_type"] = action_type

        lead = action.get("lead_time_minutes")
        if action_type == "visit" or not action.get("datetime"):
            # 날짜가 없으면 알릴 시각도 없다
            action["lead_time_minutes"] = None
            if not action.get("lead_time_reason"):
                action["lead_time_reason"] = "날짜가 없어 알림 없음"
        elif isinstance(lead, bool) or not isinstance(lead, (int, float)) or lead < 0:
            action["lead_time_minutes"] = DEFAULT_LEAD_TIME[action_type]
            if not action.get("lead_time_reason"):
                action["lead_time_reason"] = "기본 알림 시점"

        action.setdefault("datetime", None)
        action.setdefault("all_day", False)
        action.setdefault("location", None)
        action.setdefault("evidence", "")
        action.setdefault("confidence", "medium")
        action.setdefault("lead_time_reason", "")
        action.setdefault("quick_actions", [])
        action.setdefault("requirements", [])

    return result
