// 행동(actions) 관련 서버 호출.
// 서버 응답 모양이 바뀌면 이 파일의 toAction()만 고치면 된다. 화면은 toAction()이 만든 값만 쓴다.

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

// 서버 응답 1건 → 화면에서 쓰는 모양
function toAction(row) {
  return {
    id: row.id,
    captureId: row.capture_id,
    captureTitle: row.captures?.title ?? row.capture_title ?? '',
    type: row.action_type,
    title: row.title,
    datetime: row.datetime,
    allDay: Boolean(row.all_day),
    location: row.location ?? null,
    notifyAt: row.notify_at ?? null,
    leadTimeMinutes: row.lead_time_minutes ?? null,
    status: row.status,
    confidence: row.confidence ?? null, // high / medium / low
  }
}

// 기간 안의 행동 목록 (홈, 캘린더 공용). from, to는 Date
export async function getActionsInRange(from, to) {
  const query = new URLSearchParams({ from: from.toISOString(), to: to.toISOString() })
  const res = await fetch(`${API_URL}/actions?${query}`)

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.detail || `서버 오류 (${res.status})`)
  }
  const rows = await res.json()
  return rows.map(toAction)
}
