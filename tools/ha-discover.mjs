import process from 'node:process'

const url = (process.env.HA_URL || '').replace(/\/$/, '')
const token = process.env.HA_TOKEN

if (!url || !token) {
  console.error('Set HA_URL and HA_TOKEN in .env.local before discovery.')
  process.exitCode = 2
  process.exit()
}

const response = await fetch(`${url}/api/states`, {
  headers: { Authorization: `Bearer ${token}` },
})

if (!response.ok) {
  console.error(`Home Assistant returned HTTP ${response.status}.`)
  process.exitCode = 1
  process.exit()
}

const states = await response.json()
const candidates = states
  .filter(({ entity_id, state }) => /^(light|fan|switch)\./.test(entity_id) && ['on', 'off'].includes(state))
  .map(({ entity_id, state, attributes }) => ({
    entity_id,
    state,
    name: attributes?.friendly_name || entity_id,
  }))
  .sort((a, b) => a.entity_id.localeCompare(b.entity_id))

console.log(JSON.stringify({ count: candidates.length, candidates }, null, 2))
