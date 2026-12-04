import { Route, Routes } from 'react-router-dom'
import TabLayout from './layouts/TabLayout'
import NotFoundPage from './pages/NotFoundPage'
import UploadForm from './components/UploadForm'
import ActionList from './components/ActionList'
import { useAnalyze } from './hooks/useAnalyze'

// 화면 주소 목록. 주소 이름은 routes.js 와 같게 맞춘다.
// 화면 목록과 이동 흐름: docs/frontend-architecture.md 3·4장
export default function App() {
  return (
    <Routes>
      {/* 하단 탭 바가 있는 화면 */}
      <Route element={<TabLayout />}>
        <Route index element={<UploadHome />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

// 기존 업로드 화면 (다음 커밋에서 + 탭 화면으로 옮긴다)
function UploadHome() {
  const { loading, result, error, analyze } = useAnalyze()

  return (
    <>
      <h1>캡처 한 장으로 끝내는 일정 정리</h1>
      <UploadForm onSubmit={analyze} loading={loading} />
      {error && <p className="error">{error}</p>}
      {result && <ActionList result={result} />}
    </>
  )
}
