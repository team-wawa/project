import { Outlet } from 'react-router-dom'
import TabBar from '../components/TabBar'
import './TabLayout.css'

// 하단 탭 바가 있는 화면들의 틀. <Outlet />에 각 화면이 들어간다.
// 탭 화면: 홈, 캘린더, +, 저장 장소, 쿠폰 (docs/frontend-architecture.md 3장)
export default function TabLayout() {
  return (
    <div className="tab-layout">
      <main className="app">
        <Outlet />
      </main>
      <TabBar />
    </div>
  )
}
