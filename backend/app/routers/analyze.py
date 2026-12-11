from typing import Optional

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile

from app import config
from app.auth import get_user_id
from app.services.ai import AI_RAW_KEY, analyze_image
from app.services.db import save_capture

router = APIRouter()


@router.post("/analyze")
async def analyze(
    file: UploadFile = File(...),
    user_id: Optional[str] = Depends(get_user_id),
):
    """스크린샷 1장을 받아 행동 목록(JSON)을 돌려준다. 로그인한 사용자의 캡처로 저장한다."""
    if file.content_type not in config.ALLOWED_TYPES:
        raise HTTPException(400, f"지원하지 않는 파일 형식입니다: {file.content_type}")

    data = await file.read()
    if len(data) > config.MAX_FILE_MB * 1024 * 1024:
        raise HTTPException(400, f"파일이 너무 큽니다. 최대 {config.MAX_FILE_MB}MB")

    try:
        result = analyze_image(data, file.content_type)
    except ValueError as e:
        raise HTTPException(502, str(e))
    except Exception as e:  # AI API 오류 등
        raise HTTPException(500, f"분석 중 오류가 발생했습니다: {e}")

    # 후처리 전 AI 원본은 저장에만 쓰고 프론트에는 보내지 않는다
    ai_raw = result.pop(AI_RAW_KEY, None)

    # Supabase 설정이 있고 실제 AI 분석 결과일 때만 저장한다 (예시 데이터는 저장하지 않음)
    if config.USE_DB and not config.USE_MOCK:
        try:
            result["capture_id"] = save_capture(
                data, file.content_type, result, ai_raw=ai_raw, user_id=user_id
            )
        except Exception as e:
            # 저장에 실패해도 분석 결과는 그대로 돌려준다
            print(f"[저장 실패] {e}")
            result.setdefault("warnings", []).append("저장 실패: 분석 결과가 저장되지 않았어요.")

    return result
