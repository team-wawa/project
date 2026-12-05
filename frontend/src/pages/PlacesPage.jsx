import PagePlaceholder from '../components/PagePlaceholder'
import { paths } from '../routes'

// 저장 장소 탭 (US-10, US-20)
// 보여주는 데이터: category place 원본을 area_tag(동네)별로 묶은 목록. 이름, 저장 날짜
// 실행: [지도에서 보기] = 카카오맵·네이버지도 검색 링크 (API 키 없음)
// 이동: 장소를 누르면 그 장소의 원본 상세
export default function PlacesPage() {
  return (
    <PagePlaceholder
      title="저장 장소"
      story="US-10 · US-20"
      parts={['동네별 장소 목록 (접기·펼치기)', '지도에서 보기']}
      links={[{ to: paths.capture('example-place'), label: '장소 원본 상세 (예시)' }]}
    />
  )
}
