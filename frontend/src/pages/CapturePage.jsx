import { useParams } from 'react-router-dom'
import PagePlaceholder from '../components/PagePlaceholder'
import { paths } from '../routes'

// 원본 상세 (US-05, 06, 07, 12, 13, 14, 15, 17)
// 주소: /captures/:captureId  (알림을 누르면 이 화면이 열린다)
// 보여주는 데이터: captures 1개 + 그 actions 목록 (+ 공유 중이면 체크 현황)
// - 제목·요약: 눌러서 바로 수정
// - warnings: 노란 경고 칸
// - 원본 보기: image_path 이미지 크게 보기
// - 행동 카드: 날짜, 알림 시각과 이유, 준비(requirements), 실행 버튼, 근거 문장, 완료 체크, [수정]
//   confidence 가 low·medium 이면 노란 카드 + "확인이 필요해요"
// - [+ 행동 추가]
// - 공유: category notice 만 [단톡방에 공유하기]. 공유 중이면 행동별 "완료 N명" 또는 "참여 N/인원명"
// - 원본 삭제
// 종류별 차이
// - gifticon: 바코드 크게 보기, 쿠폰 코드 복사, 사용 완료 체크
// - place: 행동 카드 대신 장소 정보와 [지도에서 보기]
// 실행 버튼: 링크 열기, 복사, 전화, 캘린더에 추가(구글 링크·.ics), 지도에서 보기(실제 장소일 때만)
export default function CapturePage() {
  const { captureId } = useParams()

  return (
    <PagePlaceholder
      title="원본 상세"
      story={`captureId: ${captureId}`}
      back
      parts={[
        '제목·요약 (눌러서 수정)',
        '경고',
        '원본 보기',
        '행동 카드 목록',
        '공유 · 체크 현황',
        '원본 삭제',
      ]}
      links={[
        { to: paths.actionEdit('example'), label: '행동 수정' },
        { to: paths.actionNew(captureId), label: '행동 추가' },
        { to: paths.accountCompare('example'), label: '계좌번호 원본 대조' },
        { to: paths.shareSetup(captureId), label: '단톡방에 공유하기' },
      ]}
    />
  )
}
