import { useQuery } from '@tanstack/react-query'
import { getStack, getDeployments } from '../api'

export default function DeploymentStatus() {
  const { data: stack } = useQuery({
    queryKey: ['stack'],
    queryFn: getStack,
    refetchInterval: 10000,
  })
  const { data: history } = useQuery({
    queryKey: ['deployments'],
    queryFn: getDeployments,
    refetchInterval: 10000,
  })

  return (
    <div className="card">
      <h2>Deployment Status</h2>
      {stack && (
        <div className="stack-info">
          <span className="label">Active stack</span>
          <span className={`badge ${stack.active === 'blue' ? 'blue' : 'green'}`}>
            {stack.active}
          </span>
          <span className="label" style={{ marginLeft: '1rem' }}>Image</span>
          <span className="value">{stack.image_tag}</span>
        </div>
      )}
      <h3>Build History</h3>
      {history && history.length === 0 && (
        <p className="muted">No deployments yet.</p>
      )}
      {history && history.map((d, i) => (
        <div key={i} className="history-row">
          <span className={`badge ${d.env === 'blue' ? 'blue' : 'green'}`}>{d.env}</span>
          <span>{d.version}</span>
          <span className="muted">{new Date(d.timestamp).toLocaleString()}</span>
          <span className="badge green">{d.status}</span>
        </div>
      ))}
    </div>
  )
}
