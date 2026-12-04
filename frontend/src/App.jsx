import { Navigate, Route, Routes } from 'react-router-dom'
import TabLayout from './layouts/TabLayout'
import AddPage from './pages/AddPage'
import NotFoundPage from './pages/NotFoundPage'
import { paths } from './routes'

// 화면 주소 목록. 주소 이름은 routes.js 와 같게 맞춘다.
// 화면 목록과 이동 흐름: docs/frontend-architecture.md 3·4장
export default function App() {
  return (
    <Routes>
      {/* 하단 탭 바가 있는 화면 */}
      <Route element={<TabLayout />}>
        <Route index element={<Navigate to={paths.add} replace />} />
        <Route path="add" element={<AddPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
