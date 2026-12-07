"""분석 결과를 Supabase 에 저장한다. 테이블 구조는 docs/db-schema.sql 참고."""

import uuid

from app import config

# 파일 형식별 확장자
EXTENSIONS = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
    "image/heic": "heic",
    "image/heif": "heif",
}

_client = None


def _get_client():
    """Supabase 연결을 한 번만 만들고 계속 재사용한다."""
    global _client
    if _client is None:
        # 키가 있을 때만 불러온다 (키 없이도 서버가 뜨게)
        from supabase import create_client

        _client = create_client(config.SUPABASE_URL, config.SUPABASE_SECRET_KEY)
    return _client


def save_capture(
    image_bytes: bytes, mime_type: str, result: dict, ai_raw: dict | None = None
) -> str:
    """원본 이미지와 분석 결과를 저장하고, 저장된 캡처의 id 를 돌려준다.

    ai_raw: 후처리 전 AI 원본 응답 (디버깅·정확도 평가용으로 그대로 저장)
    """
    client = _get_client()
    capture_id = str(uuid.uuid4())

    # 1. 원본 이미지를 Storage 에 올린다
    image_path = f"{capture_id}.{EXTENSIONS.get(mime_type, 'bin')}"
    client.storage.from_(config.SUPABASE_BUCKET).upload(
        image_path, image_bytes, {"content-type": mime_type}
    )

    # 2. captures 테이블에 캡처 원본 1줄
    source = result.get("source", {})
    client.table("captures").insert(
        {
            "id": capture_id,
            "input_type": "image",
            "image_path": image_path,
            "category": source.get("category"),
            "title": source.get("title"),
            "summary": source.get("summary"),
            "organizer": source.get("organizer"),
            "area_tag": source.get("area_tag"),
            "warnings": result.get("warnings", []),
            "ai_raw": ai_raw,
        }
    ).execute()

    # 3. actions 테이블에 행동 여러 줄
    rows = [
        {
            "capture_id": capture_id,
            "action_type": action["action_type"],
            "title": action.get("title") or "제목 없음",
            "datetime": action.get("datetime"),
            "all_day": action.get("all_day", False),
            "location": action.get("location"),
            "evidence": action.get("evidence"),
            "confidence": action.get("confidence"),
            "lead_time_minutes": action.get("lead_time_minutes"),  # visit 등은 null
            "lead_time_reason": action.get("lead_time_reason"),
            "quick_actions": action.get("quick_actions", []),
            "requirements": action.get("requirements", []),
        }
        for action in result.get("actions", [])
    ]
    if rows:
        client.table("actions").insert(rows).execute()

    return capture_id