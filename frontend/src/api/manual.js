// 직접 입력(분석 실패한 캡처) 저장 서버 호출.
// 서버 응답 모양이 바뀌면 이 파일만 고치면 된다.

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

// 원본 1개 + 행동 여러 개를 한 번에 저장한다.
// todos: [{ title, actionType, date: 'YYYY-MM-DD', time: 'HH:MM' | '', allDay }]
export async function saveManualCapture({ imagePath, category, title, description, todos }) {
  const res = await fetch(`${API_URL}/captures/manual`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      image_path: imagePath ?? null,
      category,
      title,
      description,
      actions: todos.map((t) => ({
        title: t.title,
        action_type: t.actionType,
        datetime: t.date
          ? new Date(`${t.date}T${t.allDay || !t.time ? '00:00' : t.time}`).toISOString()
          : null,
        all_day: t.allDay || !t.time,
      })),
    }),
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.detail || `서버 오류 (${res.status})`)
  }
  return res.json()
}
