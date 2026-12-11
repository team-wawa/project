import { useCallback, useEffect, useState } from 'react'
import { getActionsInRange } from '../api/actions'

// 기간 안의 행동 목록을 불러온다. (로딩, 에러, 다시 시도)
// from, to는 Date. 값이 같으면 다시 부르지 않도록 시각(숫자)으로 비교한다.
export function useActionsInRange(from, to) {
  const fromTime = from.getTime()
  const toTime = to.getTime()
  const [actions, setActions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setActions(await getActionsInRange(new Date(fromTime), new Date(toTime)))
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [fromTime, toTime])

  useEffect(() => {
    load()
  }, [load])

  return { actions, loading, error, reload: load }
}
