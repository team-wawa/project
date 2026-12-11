// 약속 등록 관련 서버 호출.
// 서버 응답 모양이 바뀌면 이 파일만 고치면 된다.

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

async function fail(res) {
  const body = await res.json().catch(() => ({}))
  throw new Error(body.detail || `서버 오류 (${res.status})`)
}

// 약속 1건 등록. date: 'YYYY-MM-DD', time: 'HH:MM' 또는 '' (비우면 종일)
export async function createAppointment({ title, date, time, areaTag }) {
  const allDay = !time
  const datetime = new Date(`${date}T${time || '00:00'}`).toISOString()
  const res = await fetch(`${API_URL}/appointments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, datetime, all_day: allDay, area_tag: areaTag }),
  })
  if (!res.ok) await fail(res)
  return res.json()
}

// 저장 장소 전체 (동네 이름표와 추천에 쓴다)
export async function getSavedPlaces() {
  const res = await fetch(`${API_URL}/places`)
  if (!res.ok) await fail(res)
  const rows = await res.json()
  return rows.map((row) => ({
    captureId: row.id ?? row.capture_id,
    title: row.title,
    areaTag: row.area_tag ?? null,
  }))
}
