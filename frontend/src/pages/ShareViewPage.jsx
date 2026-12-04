import { useParams } from 'react-router-dom'
import PagePlaceholder from '../components/PagePlaceholder'

// 공유 열람 (US-15, US-16) — 로그인 없이 단톡방 링크로만 여는 화면. 하단 탭·뒤로 버튼 없음
// 주소: /s/:token
// 보여주는 데이터: 공유된 원본의 제목, 요약, 행동, 실행 버튼 (원본 이미지·evidence·organizer 는 숨김)
// - 닉네임 입력: 같은 기기에서 다시 열면 그대로 보이도록 기기에 저장
// - 행동별 완료 체크
// - 계좌번호를 포함한 공유면 [계좌번호 복사] (대조는 공유한 사람이 미리 함)
export default function ShareViewPage() {
  const { token } = useParams()

  return (
    <PagePlaceholder
      title="공유 열람"
      story={`token: ${token}`}
      parts={['제목·요약', '닉네임 입력', '행동별 완료 체크', '실행 버튼']}
    />
  )
}
