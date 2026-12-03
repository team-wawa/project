import UploadForm from './components/UploadForm'
import ActionList from './components/ActionList'
import { useAnalyze } from './hooks/useAnalyze'

export default function App() {
  const { loading, result, error, analyze } = useAnalyze()

  return (
    <main className="app">
      <h1>캡처 한 장으로 끝내는 일정 정리</h1>
      <UploadForm onSubmit={analyze} loading={loading} />
      {error && <p className="error">{error}</p>}
      {result && <ActionList result={result} />}
    </main>
  )
}
