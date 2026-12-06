import { Link } from 'react-router-dom'
import BackButton from './BackButton'

// 아직 화면을 만들지 않은 페이지에 임시로 보여주는 뼈대.
// 화면을 만들 때 이 컴포넌트를 지우고 실제 화면으로 바꾼다.
// - title: 화면 이름
// - story: 관련 사용자 스토리 (예: 'US-19')
// - back: true면 뒤로 버튼을 보여준다. 문자열이면 이전 화면이 없을 때 갈 주소
// - parts: 이 화면에 들어갈 요소 목록
// - links: 이 화면에서 이동할 수 있는 화면 [{ to, label }]
export default function PagePlaceholder({ title, story, back, parts = [], links = [], children }) {
  return (
    <section className="page-placeholder">
      {back && <BackButton fallback={typeof back === 'string' ? back : undefined} />}
      <h1>{title}</h1>
      {story && <p className="muted">{story} · 화면 준비 중</p>}
      {children}
      {parts.length > 0 && (
        <ul>
          {parts.map((part) => (
            <li key={part}>{part}</li>
          ))}
        </ul>
      )}
      {links.length > 0 && (
        <nav className="placeholder-links">
          {links.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label} →
            </Link>
          ))}
        </nav>
      )}
    </section>
  )
}
