import { useParams } from 'react-router-dom'
import PagePlaceholder from '../components/PagePlaceholder'

// 행동 추가 (US-06)
// 주소: /captures/:captureId/actions/new
// 만드는 데이터: 그 원본에 actions 1개 (행동 수정과 같은 항목, 빈칸으로 시작)
// - 종류를 고르면 알림 시점이 자동으로 들어간다 (기본값은 docs/ai-output-format.md)
// - 직접 추가한 행동: evidence 빈칸, confidence high
// 추가 후: 이전 화면(원본 상세)으로 돌아간다
export default function ActionNewPage() {
  const { captureId } = useParams()

  return (
    <PagePlaceholder
      title="행동 추가"
      story={`captureId: ${captureId}`}
      back
      parts={['제목', '종류', '날짜·시각·종일', '장소', '알림 시점 (자동)', '추가하기']}
    />
  )
}
