import { createRoot, type Root } from 'react-dom/client'
import { Dashboard } from './dashboard'
import { parseDashboard, type DashboardConfig } from './config'
import css from './styles.css?inline'

interface HomeAssistant {
  connected?: boolean
  states: Record<string, { state: string } | undefined>
  callService(domain: string, service: string, data: { entity_id: string }): Promise<unknown>
}

class HomeDashboard extends HTMLElement {
  private readonly mountPoint = document.createElement('div')
  private root?: Root
  private config?: DashboardConfig
  private session?: HomeAssistant

  constructor() {
    super()
    const style = document.createElement('style')
    style.textContent = css
    this.attachShadow({ mode: 'open' }).append(style, this.mountPoint)
  }

  setConfig(config: { dashboard?: unknown }) {
    this.config = parseDashboard(config.dashboard)
    this.render()
  }

  set hass(session: HomeAssistant) {
    this.session = session
    this.render()
  }

  connectedCallback() {
    this.root = createRoot(this.mountPoint)
    this.render()
  }

  disconnectedCallback() {
    this.root?.unmount()
    this.root = undefined
  }

  getCardSize() {
    return 4
  }

  private render() {
    if (!this.root || !this.config) return
    this.root.render(<Dashboard config={this.config} adapter={{
      state: id => this.session?.connected === false ? undefined : this.session?.states[id]?.state,
      set: async (id, on) => {
        if (!this.session || this.session.connected === false) throw new Error('Home Assistant disconnected')
        await this.session.callService(id.split('.')[0], on ? 'turn_on' : 'turn_off', { entity_id: id })
      },
    }} />)
  }
}

if (!customElements.get('home-dashboard')) customElements.define('home-dashboard', HomeDashboard)
