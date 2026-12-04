import { Link } from 'react-router-dom'
import UploadForm from '../components/UploadForm'
import ActionList from '../components/ActionList'
import { useAnalyze } from '../hooks/useAnalyze'
import { paths } from '../routes'

// + 탭 (US-01 캡처 올리기)
// 지금은 #7에서 만든 업로드 화면을 그대로 옮겨 둔 상태.
// 목업대로 만들 때 추가할 것: 텍스트 붙여넣기(US-02), 약속 등록 링크(US-10),
// 분석 실패한 캡처의 직접 입력 링크, 분석 후 원본 상세로 이동
export default function AddPage() {
  const { loading, result, error, analyze } = useAnalyze()

  return (
    <>
      <h1>캡처 한 장으로 끝내는 일정 정리</h1>
      <UploadForm onSubmit={analyze} loading={loading} />
      {error && <p className="error">{error}</p>}
      {result && <ActionList result={result} />}
      <nav className="placeholder-links">
        <Link to={paths.appointmentNew}>약속 등록 →</Link>
        <Link to={paths.manualEntry}>직접 입력 (분석 실패한 캡처) →</Link>
      </nav>
    </>
  )
}
