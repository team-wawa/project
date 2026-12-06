import { useParams } from 'react-router-dom'
import PagePlaceholder from '../components/PagePlaceholder'

// 행동 수정 (US-06, US-08)
// 주소: /actions/:actionId/edit
// 고치는 데이터: actions 의 title, action_type, datetime, all_day, location, lead_time_minutes
// - 알림 시점: [일][시간][분] 전. 처음에는 자동 값, 바꾸면 "직접 설정한 알림"
// - 알림 시각 미리 보기: "M/D(요) HH:MM에 알려드려요"
// - [저장], [이 행동 삭제]
// 저장·삭제 후: 이전 화면(원본 상세)으로 돌아간다
export default function ActionEditPage() {
  const { actionId } = useParams()

  return (
    <PagePlaceholder
      title="행동 수정"
      story={`actionId: ${actionId}`}
      back
      parts={['제목', '종류', '날짜·시각·종일', '장소', '알림 시점 (일·시간·분 전)', '저장 · 삭제']}
    />
  )
}
