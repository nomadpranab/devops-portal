import { useQuery } from '@tanstack/react-query'
import { getContainers } from '../api'

const statusColor = (status) => {
  if (status === 'running') return '#22c55e'
  if (status === 'exited') return '#ef4444'
  return '#f59e0b'
}

export default function ContainerList() {
  const { data, isLoading } = useQuery({
    queryKey: ['containers'],
    queryFn: getContainers,
    refetchInterval: 5000,
  })

  if (isLoading) return <div className="card">Loading containers...</div>

  return (
    <div className="card">
      <h2>Containers</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Image</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map(c => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.image}</td>
              <td>
                <span style={{ color: statusColor(c.status) }}>
                  ● {c.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
