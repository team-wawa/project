import { useParams } from 'react-router-dom'
import PagePlaceholder from '../components/PagePlaceholder'

// 공유하기 전 설정 (US-15, US-18)
// 주소: /captures/:captureId/share  (category notice 원본에서만 들어온다)
// - 계좌번호 포함 여부 선택. 포함하면 공유하는 사람이 여기서 원본과 대조하고 확인 체크
// - [링크 만들고 복사하기] → 공유 링크(/s/:token)를 만들어 복사
// 만든 뒤: 이전 화면(원본 상세)으로 돌아가고, 원본 상세는 "공유 중"으로 바뀐다
export default function ShareSetupPage() {
  const { captureId } = useParams()

  return (
    <PagePlaceholder
      title="공유하기 전 설정"
      story={`captureId: ${captureId}`}
      back
      parts={['계좌번호 포함 여부', '포함 시 원본 대조 확인', '링크 만들고 복사하기']}
    />
  )
}
