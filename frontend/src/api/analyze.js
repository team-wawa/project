// 서버 호출은 전부 api/ 폴더에 둔다. (나중에 앱으로 옮길 때 그대로 복사)

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export async function analyzeScreenshot(file) {
  const formData = new FormData()
  formData.append('file', file)

  const res = await fetch(`${API_URL}/analyze`, {
    method: 'POST',
    body: formData,
  })

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.detail || `서버 오류 (${res.status})`)
  }
  return res.json()
}
