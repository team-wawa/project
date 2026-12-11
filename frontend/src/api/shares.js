// 공유 관련 서버 호출.

// 내가 공유 중인 공지 목록 (홈 "공유 중인 공지")
// TODO: 서버에 목록 API가 생기면 여기만 채운다. 그 전까지는 빈 목록 → 홈에 "공유 중인 공지가 없어요"로 보인다.
// 화면이 쓰는 모양:
// [{ captureId, title, nextAction: { title, datetime } | null, counts: [{ label, done }] }]
export async function getMyShares() {
  return []
}
