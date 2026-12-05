import PagePlaceholder from '../components/PagePlaceholder'
import { paths } from '../routes'

// 캘린더 탭: 한 달 보기
// 보여주는 데이터: 한 달 동안의 행동 (actions.datetime). 날짜마다 점, 확인이 필요한 행동은 노란 점
// 날짜를 누르면 그날 행동 목록, 행동을 누르면 원본 상세
// 표시 규칙: all_day 는 날짜만, 시간이 지난 일정은 회색, 완료는 파란색
export default function CalendarPage() {
  return (
    <PagePlaceholder
      title="캘린더"
      parts={['월 달력 (날짜별 점)', '선택한 날짜의 행동 목록']}
      links={[{ to: paths.capture('example'), label: '원본 상세 (예시)' }]}
    />
  )
}
