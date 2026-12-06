import PagePlaceholder from '../components/PagePlaceholder'
import { paths } from '../routes'

// 직접 입력 (분석에 실패한 캡처, PRD 11장 "분석에 실패했어요 + 직접 입력 화면")
// 주소: /add/manual
// 보여주는 데이터: 실패한 캡처의 원본 이미지 (분석 실패 시 백엔드가 image_path 를 돌려줘야 함)
// 입력: 게시물 종류(공지·약속·기프티콘·티켓·장소·기타)에 따라 다른 칸
// 만드는 데이터: captures 1개 + actions (evidence 빈칸, confidence high)
// 저장 후: 이전 화면(+ 탭)으로 돌아간다
export default function ManualEntryPage() {
  return (
    <PagePlaceholder
      title="직접 입력"
      story="분석 실패한 캡처"
      back={paths.add}
      parts={['실패한 캡처 원본', '게시물 종류', '종류별 입력 칸', '저장하기']}
    />
  )
}
