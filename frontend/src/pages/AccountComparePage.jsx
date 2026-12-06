import { useParams } from 'react-router-dom'
import PagePlaceholder from '../components/PagePlaceholder'

// 계좌번호 원본 대조 (US-13)
// 주소: /actions/:actionId/compare
// 보여주는 데이터: 그 행동의 계좌번호(quick_actions copy 값), 근거 문장(evidence), 원본 이미지 확대
// 안내: "원본과 일치하는지 확인하세요" → [복사하기]
export default function AccountComparePage() {
  const { actionId } = useParams()

  return (
    <PagePlaceholder
      title="계좌번호 원본 대조"
      story={`actionId: ${actionId}`}
      back
      parts={['계좌번호', '근거 문장', '원본 이미지 확대', '복사하기']}
    />
  )
}
