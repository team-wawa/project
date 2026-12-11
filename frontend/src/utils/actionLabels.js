// action_type → 화면에 보이는 이름 (docs/ai-output-format.md action_type 종류)
const LABELS = {
  submission: '제출',
  payment: '입금',
  refund: '환불',
  ticketing: '티켓팅',
  event: '행사',
  appointment: '약속',
  expiry: '만료',
  visit: '방문',
  other: '기타',
}

export function actionTypeLabel(type) {
  return LABELS[type] || '기타'
}
