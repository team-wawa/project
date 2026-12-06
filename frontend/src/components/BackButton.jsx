import { useGoBack } from '../hooks/useGoBack'

// 화면 왼쪽 위 '‹ 뒤로' 버튼. fallback: 이전 화면이 없을 때 갈 주소
export default function BackButton({ fallback, label = '‹ 뒤로' }) {
  const goBack = useGoBack(fallback)
  return (
    <button type="button" className="back-button" onClick={goBack}>
      {label}
    </button>
  )
}
