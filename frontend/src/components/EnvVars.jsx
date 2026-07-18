import { useQuery } from '@tanstack/react-query'
import { getEnv } from '../api'

export default function EnvVars() {
  const { data, isLoading } = useQuery({
    queryKey: ['env'],
    queryFn: getEnv,
  })

  if (isLoading) return <div className="card">Loading env vars...</div>

  return (
    <div className="card">
      <h2>Environment Variables</h2>
      <table>
        <thead>
          <tr><th>Key</th><th>Value</th></tr>
        </thead>
        <tbody>
          {Object.entries(data).map(([k, v]) => (
            <tr key={k}>
              <td><code>{k}</code></td>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
