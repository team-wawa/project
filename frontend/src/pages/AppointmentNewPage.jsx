import PagePlaceholder from '../components/PagePlaceholder'
import { paths } from '../routes'

// 약속 등록 (US-10)
// 주소: /add/appointment
// 입력: 제목(선택), 날짜, 시간, 동네
// 만드는 데이터: captures 1개(input_type manual, area_tag) + actions 1개(appointment, 2시간 전 알림)
// - 제목을 비우면 "성수에서 약속"처럼 동네로 만든다
// 저장 후: 같은 동네(area_tag)의 저장 장소를 추천으로 보여준다 → [확인]을 누르면 이전 화면
export default function AppointmentNewPage() {
  return (
    <PagePlaceholder
      title="약속 등록"
      story="US-10"
      back={paths.add}
      parts={['제목 (선택)', '날짜·시간', '동네', '저장 → 같은 동네 장소 추천']}
    />
  )
}
