// 화면 주소는 전부 여기에 모아 둔다. (주소를 바꿀 때 이 파일만 고치면 됨)
// 화면 목록과 이동 흐름: docs/frontend-architecture.md 3·4장

export const paths = {
  // 하단 탭 화면
  home: '/',
  calendar: '/calendar',
  add: '/add',
  places: '/places',
  coupons: '/coupons',

  // + 탭에서 들어가는 화면
  appointmentNew: '/add/appointment', // 약속 등록 (US-10)
  manualEntry: '/add/manual', // 직접 입력 (분석 실패한 캡처)

  // 원본 상세와 그 안에서 들어가는 화면
  capture: (captureId) => `/captures/${captureId}`,
  actionNew: (captureId) => `/captures/${captureId}/actions/new`,
  shareSetup: (captureId) => `/captures/${captureId}/share`,
  actionEdit: (actionId) => `/actions/${actionId}/edit`,
  accountCompare: (actionId) => `/actions/${actionId}/compare`,

  // 공유 열람 (로그인 없이 링크로만 열림, 하단 탭 없음)
  shareView: (token) => `/s/${token}`,
}
