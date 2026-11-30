import { useState } from 'react'
import { analyzeScreenshot } from '../api/analyze'

// 분석 요청 상태(로딩, 결과, 에러)를 관리한다.
export function useAnalyze() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  async function analyze(file) {
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const data = await analyzeScreenshot(file)
      setResult(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return { loading, result, error, analyze }
}
