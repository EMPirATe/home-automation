import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { parse } from 'yaml'
import example from '../configs/example/dashboard.yaml?raw'
import { Dashboard } from './dashboard'
import { parseDashboard, type DashboardConfig } from './config'
import './styles.css'

function Preview({ config }: { config: DashboardConfig }) {
  const [states, setStates] = useState<Record<string, string>>({})
  return <Dashboard config={config} adapter={{
    state: id => states[id] ?? 'off',
    set: async (id, on) => setStates(state => ({ ...state, [id]: on ? 'on' : 'off' })),
  }} />
}

const root = createRoot(document.getElementById('root')!)
async function start() {
  try {
    let yaml = example
    if (import.meta.env.DEV) {
      const response = await fetch('/local-dashboard-config.yaml')
      if (!response.ok) throw new Error(await response.text())
      yaml = await response.text()
    }
    root.render(<Preview config={parseDashboard(parse(yaml))} />)
  } catch (error) {
    root.render(<pre role="alert" className="p-4 whitespace-pre-wrap">{String(error)}</pre>)
  }
}
void start()
