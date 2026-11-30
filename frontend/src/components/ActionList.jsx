import { formatDateTime, formatLeadTime, dDay } from '../utils/date'

function QuickActionButton({ qa }) {
  if (qa.type === 'link') {
    return (
      <a className="qa" href={qa.value} target="_blank" rel="noreferrer">
        {qa.label}
      </a>
    )
  }
  if (qa.type === 'call') {
    return (
      <a className="qa" href={`tel:${qa.value}`}>
        {qa.label}
      </a>
    )
  }
  // copy
  return (
    <button className="qa" type="button" onClick={() => navigator.clipboard?.writeText(qa.value)}>
      {qa.label}
    </button>
  )
}

function ActionCard({ action }) {
  const d = dDay(action.datetime)
  const uncertain = action.confidence !== 'high'

  return (
    <li className={`card ${uncertain ? 'uncertain' : ''}`}>
      <div className="card-head">
        <strong>{action.title}</strong>
        {d != null && <span className="dday">{d === 0 ? 'D-DAY' : d > 0 ? `D-${d}` : '지남'}</span>}
      </div>
      <div className="meta">
        {formatDateTime(action.datetime, action.all_day)}
        {action.location && ` · ${action.location}`}
      </div>
      {action.lead_time_minutes != null && (
        <div className="lead">
          🔔 {formatLeadTime(action.lead_time_minutes)} 알림 · {action.lead_time_reason}
        </div>
      )}
      {action.requirements?.length > 0 && (
        <div className="req">준비: {action.requirements.join(', ')}</div>
      )}
      {action.quick_actions?.length > 0 && (
        <div className="qa-row">
          {action.quick_actions.map((qa, i) => (
            <QuickActionButton key={i} qa={qa} />
          ))}
        </div>
      )}
      <blockquote className="evidence">“{action.evidence}”</blockquote>
      {uncertain && <div className="warn-tag">확인이 필요해요</div>}
    </li>
  )
}

export default function ActionList({ result }) {
  const { source, actions, warnings } = result

  return (
    <section className="result">
      <h2>{source?.title}</h2>
      {source?.summary && <p className="summary">{source.summary}</p>}

      {warnings?.length > 0 && (
        <ul className="warnings">
          {warnings.map((w, i) => (
            <li key={i}>⚠️ {w}</li>
          ))}
        </ul>
      )}

      <ul className="actions">
        {actions.map((a, i) => (
          <ActionCard key={i} action={a} />
        ))}
      </ul>
    </section>
  )
}
