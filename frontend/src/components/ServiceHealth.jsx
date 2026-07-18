import { useQuery } from '@tanstack/react-query'
import { getHealth } from '../api'

export default function ServiceHealth() {
  const { data, isLoading } = useQuery({
    queryKey: ['health'],
    queryFn: getHealth,
    refetchInterval: 10000,
  })

  if (isLoading) return <div className="card">Loading health...</div>

  return (
    <div className="card">
      <h2>Service Health</h2>
      {data.map(s => (
        <div key={s.name} className="health-row">
          <span>{s.name}</span>
          <span className={`badge ${s.status === 'running' ? 'green' : 'red'}`}>
            {s.status}
          </span>
        </div>
      ))}
    </div>
  )
}
