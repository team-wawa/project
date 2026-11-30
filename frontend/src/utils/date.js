// 날짜 계산·표시 함수는 utils/ 에 둔다. (화면 코드와 분리)

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

// "2026-12-05T18:00:00+09:00" → "12/5(토) 18:00"
export function formatDateTime(iso, allDay = false) {
  if (!iso) return '날짜 없음'
  const d = new Date(iso)
  const base = `${d.getMonth() + 1}/${d.getDate()}(${WEEKDAYS[d.getDay()]})`
  if (allDay) return base
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${base} ${hh}:${mm}`
}

// 1440 → "1일 전", 10 → "10분 전"
export function formatLeadTime(minutes) {
  if (minutes == null) return ''
  if (minutes >= 1440 && minutes % 1440 === 0) return `${minutes / 1440}일 전`
  if (minutes >= 60 && minutes % 60 === 0) return `${minutes / 60}시간 전`
  return `${minutes}분 전`
}

// 오늘 기준 D-day. 지났으면 음수
export function dDay(iso) {
  if (!iso) return null
  const target = new Date(iso)
  const today = new Date()
  target.setHours(0, 0, 0, 0)
  today.setHours(0, 0, 0, 0)
  return Math.round((target - today) / 86400000)
}
