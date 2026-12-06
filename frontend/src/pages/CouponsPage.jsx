import PagePlaceholder from '../components/PagePlaceholder'
import { paths } from '../routes'

// 쿠폰 탭 (US-14, US-20)
// 보여주는 데이터: category gifticon 원본 + 그 expiry 행동
// - 사용 가능: 만료가 가까운 순, D-day 표시
// - 사용 완료: expiry 행동이 완료된 쿠폰 (접기·펼치기)
// - 만료됨: 날짜가 지났고 완료하지 않은 쿠폰 (접기·펼치기)
// - 요약: 사용 가능 N장, 7일 안에 만료 N장, 이번 달 사용 N장 (금액 칸이 없어 장수로 표시)
// 이동: 쿠폰을 누르면 원본 상세 (바코드 크게 보기)
export default function CouponsPage() {
  return (
    <PagePlaceholder
      title="쿠폰 보관함"
      story="US-14 · US-20"
      parts={['요약 (장수)', '사용 가능', '사용 완료', '만료됨']}
      links={[{ to: paths.capture('example-gift'), label: '쿠폰 원본 상세 (예시)' }]}
    />
  )
}
