// 저장 장소(place 원본) 관련 서버 호출.
// 서버 응답 모양이 바뀌면 이 파일의 toPlace()만 고치면 된다. 화면은 toPlace()가 만든 값만 쓴다.

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

// 서버 응답 1건 → 화면에서 쓰는 모양
function toPlace(row) {
  return {
    captureId: row.id ?? row.capture_id,
    title: row.title ?? '',
    areaTag: row.area_tag ?? null, // 동네 이름. 없으면 null
    savedAt: row.created_at,
  }
}

// 저장한 장소 전체 (PRD GET /places). 동네별로 묶는 건 화면에서 한다
export async function getPlaces() {
  const res = await fetch(`${API_URL}/places`)

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.detail || `서버 오류 (${res.status})`)
  }
  const rows = await res.json()
  return rows.map(toPlace)
}
