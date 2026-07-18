import { useQuery } from '@tanstack/react-query'
import { getServer } from '../api'

export default function ServerStats() {
  const { data, isLoading } = useQuery({
    queryKey: ['server'],
    queryFn: getServer,
    refetchInterval: 5000,
  })

  if (isLoading) return <div className="card">Loading server stats...</div>

  return (
    <div className="card">
      <h2>Server Stats</h2>
      <div className="grid-3">
        <div className="stat">
          <span className="label">CPU</span>
          <span className="value">{data.cpu_percent}%</span>
        </div>
        <div className="stat">
          <span className="label">RAM</span>
          <span className="value">{data.ram_percent}%</span>
          <span className="sub">{data.ram_used_gb}GB / {data.ram_total_gb}GB</span>
        </div>
        <div className="stat">
          <span className="label">Disk</span>
          <span className="value">{data.disk_percent}%</span>
          <span className="sub">{data.disk_used_gb}GB / {data.disk_total_gb}GB</span>
        </div>
      </div>
    </div>
  )
}
