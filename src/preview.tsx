import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { parse } from 'yaml'
import example from '../configs/example/dashboard.yaml?raw'
import { Dashboard } from './dashboard'
import { parseDashboard, type DashboardConfig } from './config'
import './styles.css'

function Preview({ config }: { config: DashboardConfig }) {
  const [states, setStates] = useState<Record<string, string>>({})
  const live = import.meta.env.DEV && Boolean(import.meta.env.VITE_LIVE_HOME_ASSISTANT)
  useEffect(() => {
    if (!live) return
    fetch('/local-ha/states').then(response => response.json()).then(setStates)
  }, [live])
  return <Dashboard config={config} adapter={{
    state: id => states[id] ?? (live ? undefined : 'off'),
    set: async (id, on) => {
      if (!live) { setStates(state => ({ ...state, [id]: on ? 'on' : 'off' })); return }
      const response = await fetch('/local-ha/service', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ domain: id.split('.')[0], service: on ? 'turn_on' : 'turn_off', entity_id: id }) })
      if (!response.ok) throw new Error(await response.text())
      const refreshed = await fetch('/local-ha/states')
      setStates(await refreshed.json())
    },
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
