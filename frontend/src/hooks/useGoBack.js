import { useNavigate } from 'react-router-dom'
import { paths } from '../routes'

// 뒤로 가기 규칙 (docs/frontend-architecture.md 5장)
// - 이전 화면이 있으면 이전 화면으로 돌아간다.
// - 이전 화면이 없으면(알림을 눌러 바로 열린 경우 등) fallback 화면으로 간다. 기본은 홈.
export function useGoBack(fallback = paths.home) {
  const navigate = useNavigate()

  return function goBack() {
    // React Router가 기록하는 방문 순서(idx)가 0보다 크면 앱 안에서 이동해 온 것
    const idx = window.history.state?.idx ?? 0
    if (idx > 0) navigate(-1)
    else navigate(fallback, { replace: true })
  }
}
