class HomePanel extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({mode:'open'})
    this.pending = new Set()
  }

  setConfig(config) {
    if (!config.devices?.length || !config.devices.every(d =>
      /^(light|fan|switch)\.[a-z0-9_]+$/.test(d.entity) && d.name))
      throw Error('Provide devices with a name and light, fan or switch entity.')
    this.devices = config.devices
    this.shadowRoot.innerHTML = `
      <style>
        :host{display:block;background:#11272a;color:#faf6ec;font:16px system-ui;border-radius:22px;container-type:inline-size}
        main{padding:clamp(16px,4cqw,42px)}
        header,button,footer{display:flex;align-items:center;justify-content:space-between;gap:10px}
        small{font-size:14px;color:#b7cec8}
        h1{font-size:clamp(30px,5cqw,54px);letter-spacing:-.045em;margin:3px 0;font-weight:530}
        time{font-size:clamp(24px,4cqw,42px);font-variant-numeric:tabular-nums}
        section{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:22px 0 12px}
        button{border:1px solid #40575a;border-radius:20px;background:#21393d;color:inherit;cursor:pointer;text-align:left;font:600 clamp(17px,2.4cqw,24px) system-ui;padding:18px;flex-direction:column;align-items:stretch;min-height:126px;touch-action:manipulation;overflow-wrap:anywhere}
        button:focus-visible{outline:4px solid coral}
        button[aria-pressed=true]{background:#ffe1a3;color:#332b1c;border-color:transparent}
        button:disabled{opacity:.58;cursor:default}
        span{display:flex;align-items:center;justify-content:space-between;font:500 15px system-ui}
        svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
        footer{flex-wrap:wrap;color:#b7cec8}
        [role=alert]{color:#ffbcac}
        @container(max-width:640px){section{grid-template-columns:repeat(2,1fr);gap:9px}button{padding:13px;min-height:108px}}
        @container(max-width:330px){section{grid-template-columns:1fr}}
      </style>
      <main><header><div><small></small><h1>My home</h1></div><time></time></header>
      <section></section><footer><output></output><div role="alert"></div></footer></main>`
    const icons = {
      light:'M9 18h6m-5 3h4M9 15c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8Z',
      switch:'M8 2v6m8-6v6M5 8h14v3a7 7 0 0 1-14 0ZM12 18v4',
      fan:'M12 10C3 2 16-2 15 5L13 10M14 13C25 9 22 23 16 18L13 14M10 13C8 25-3 16 4 13L10 11M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0'
    }
    this.buttons = this.devices.map(d => {
      const button = document.createElement('button')
      button.innerHTML = `<span><svg viewBox="0 -1 24 25" aria-hidden="true"><path d="${icons[d.entity.split('.')[0]]}"/></svg><label></label></span>`
      button.append(d.name)
      button.onclick = () => this.toggle(d)
      this.shadowRoot.querySelector('section').append(button)
      return button
    })
    this.clock()
    this.update()
  }

  connectedCallback() {
    this.clock()
    this.timer = setInterval(() => this.clock(), 10000)
  }
  disconnectedCallback() { clearInterval(this.timer) }
  clock() {
    if (!this.buttons) return
    const now = new Date()
    this.shadowRoot.querySelector('small').textContent = now.toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'})
    this.shadowRoot.querySelector('time').textContent = now.toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'})
  }
  set hass(value) { this.api = value; this.update() }
  state(id) { return this.api?.connected === false ? undefined : this.api?.states[id]?.state }
  update() {
    let on = 0
    this.buttons?.forEach((button,i) => {
      const id = this.devices[i].entity
      const state = this.state(id)
      const active = state === 'on'
      if (active) on++
      const ready = active || state === 'off'
      button.disabled = !ready || this.pending.has(id)
      button.setAttribute('aria-pressed',String(active))
      button.querySelector('label').textContent = !ready ? 'Unavailable' : this.pending.has(id) ? 'Working…' : active ? 'On' : 'Off'
    })
    if (this.buttons) this.shadowRoot.querySelector('output').textContent = on + ' of ' + this.buttons.length + ' devices on'
  }
  async toggle({entity,name}) {
    const state = this.state(entity)
    if (!['on','off'].includes(state) || this.pending.has(entity)) return
    const alert = this.shadowRoot.querySelector('[role=alert]')
    alert.textContent = ''
    this.pending.add(entity)
    this.update()
    try {
      await this.api.callService(entity.split('.')[0],state === 'on' ? 'turn_off' : 'turn_on',{entity_id:entity})
    } catch {
      alert.textContent = 'Could not control ' + name + '. Try again.'
    } finally {
      this.pending.delete(entity)
      this.update()
    }
  }
}
customElements.define('home-panel',HomePanel)
