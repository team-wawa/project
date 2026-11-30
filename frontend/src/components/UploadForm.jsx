import { useState } from 'react'

export default function UploadForm({ onSubmit, loading }) {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)

  function handleChange(e) {
    const f = e.target.files?.[0]
    if (!f) return
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (file) onSubmit(file)
  }

  return (
    <form className="upload" onSubmit={handleSubmit}>
      <label className="upload-box">
        {preview ? (
          <img src={preview} alt="선택한 스크린샷" />
        ) : (
          <span>📷 스크린샷을 선택하세요</span>
        )}
        <input type="file" accept="image/*" onChange={handleChange} hidden />
      </label>
      <button type="submit" disabled={!file || loading}>
        {loading ? '분석 중...' : '분석하기'}
      </button>
    </form>
  )
}
