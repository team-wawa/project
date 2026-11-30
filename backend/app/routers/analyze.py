from fastapi import APIRouter, File, HTTPException, UploadFile

from app import config
from app.services.ai import analyze_image

router = APIRouter()


@router.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    """스크린샷 1장을 받아 행동 목록(JSON)을 돌려준다."""
    if file.content_type not in config.ALLOWED_TYPES:
        raise HTTPException(400, f"지원하지 않는 파일 형식입니다: {file.content_type}")

    data = await file.read()
    if len(data) > config.MAX_FILE_MB * 1024 * 1024:
        raise HTTPException(400, f"파일이 너무 큽니다. 최대 {config.MAX_FILE_MB}MB")

    try:
        return analyze_image(data, file.content_type)
    except ValueError as e:
        raise HTTPException(502, str(e))
    except Exception as e:  # AI API 오류 등
        raise HTTPException(500, f"분석 중 오류가 발생했습니다: {e}")
