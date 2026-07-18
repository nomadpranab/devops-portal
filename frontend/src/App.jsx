import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import ServerStats from './components/ServerStats'
import ContainerList from './components/ContainerList'
import ServiceHealth from './components/ServiceHealth'
import DeploymentStatus from './components/DeploymentStatus'
import EnvVars from './components/EnvVars'
import './App.css'

const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="app">
        <header>
          <h1>DevOps Portal</h1>
          <span className="live">● live</span>
        </header>
        <main>
          <ServerStats />
          <div className="grid-2">
            <ContainerList />
            <ServiceHealth />
          </div>
          <DeploymentStatus />
          <EnvVars />
        </main>
      </div>
    </QueryClientProvider>
  )
}
