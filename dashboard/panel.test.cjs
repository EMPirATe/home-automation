const test = require('node:test')
const assert = require('node:assert/strict')
global.HTMLElement = class { attachShadow() { this.shadowRoot = {querySelector:()=>({})} } }
global.customElements = {define(_, Card){global.Card = Card}}
require('./home-panel.js')
const device = {entity:'light.kitchen',name:'Kitchen'}
test('both directions, unavailable state and duplicate taps',async()=>{
  const panel = new Card()
  const calls = []
  const state = {state:'off'}
  panel.hass = {states:{[device.entity]:state},callService:(...args)=>calls.push(args)}
  await Promise.all([panel.toggle(device),panel.toggle(device)])
  state.state = 'on'
  await panel.toggle(device)
  state.state = 'unavailable'
  await panel.toggle(device)
  assert.deepEqual(calls,['turn_on','turn_off'].map(action=>['light',action,{entity_id:device.entity}]))
})
test('failed commands release the button and display an error',async()=>{
  const panel = new Card()
  const alert = {}
  panel.shadowRoot.querySelector = ()=>alert
  panel.hass = {states:{[device.entity]:{state:'off'}},callService:async()=>{throw Error()}}
  await panel.toggle(device)
  assert.match(alert.textContent,/Kitchen/)
  assert.equal(panel.pending.size,0)
})
