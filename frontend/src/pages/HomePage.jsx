import PagePlaceholder from '../components/PagePlaceholder'
import { paths } from '../routes'

// 홈 = 대시보드 (US-19)
// 보여주는 데이터
// - 알림 안내: 웹 푸시 구독이 없으면 [알림 켜기], 켤 수 없으면 이메일 입력 (US-09)
// - 오늘: 오늘~7일 뒤 행동을 하루씩 넘겨 보기 (actions.datetime)
// - 이번 주 일정: 일~토 행동 (접기·펼치기)
// - 7일 안에 만료되는 쿠폰: category gifticon + expiry 행동
// - 공유 중인 공지: 공유 링크가 있는 공지와 다음 기한, 완료 인원
// 표시 규칙: 시간이 지난 일정은 회색, 모든 행동을 마친 원본은 파란색
// 이동: 일정·쿠폰·공지를 누르면 원본 상세
export default function HomePage() {
  return (
    <PagePlaceholder
      title="홈"
      story="US-19"
      parts={[
        '알림 안내',
        '오늘 (7일 넘겨 보기)',
        '이번 주 일정',
        '7일 안에 만료되는 쿠폰',
        '공유 중인 공지',
      ]}
      links={[
        { to: paths.add, label: '캡처 올리기 (+ 탭)' },
        { to: paths.capture('example'), label: '원본 상세 (예시)' },
      ]}
    />
  )
}
