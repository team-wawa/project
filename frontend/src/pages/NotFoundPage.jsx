import PagePlaceholder from '../components/PagePlaceholder'
import { paths } from '../routes'

// 없는 주소로 들어왔을 때
export default function NotFoundPage() {
  return (
    <PagePlaceholder title="화면을 찾을 수 없어요" links={[{ to: paths.home, label: '홈으로' }]} />
  )
}
