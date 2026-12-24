import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const haUrl = () => (process.env.HA_URL || '').replace(/\/$/, '')
const haHeaders = () => ({ Authorization: `Bearer ${process.env.HA_TOKEN || ''}` })
const configuredEntities = async () => {
  const yaml = await readFile(resolve(process.env.DASHBOARD_CONFIG?.trim() || 'configs/example/dashboard.yaml'), 'utf8')
  return [...yaml.matchAll(/\bid:\s*((?:light|fan|switch)\.[a-z0-9_]+)/g)].map(match => match[1])
}

export default defineConfig({
  plugins: [
    react(),
    tailwind(),
    {
      name: 'local-dashboard-config',
      configureServer(server) {
        server.middlewares.use('/local-dashboard-config.yaml', async (_req, res) => {
          try {
            const file = process.env.DASHBOARD_CONFIG?.trim() || 'configs/example/dashboard.yaml'
            const data = await readFile(resolve(file))
            res.setHeader('Content-Type', 'text/yaml; charset=utf-8')
            res.setHeader('Cache-Control', 'no-store')
            res.end(data)
          } catch {
            res.statusCode = 404
            res.end('Dashboard configuration could not be read.')
          }
        })
        server.middlewares.use('/local-ha/states', async (_req, res) => {
          try {
            const allowed = new Set(await configuredEntities())
            const response = await fetch(`${haUrl()}/api/states`, { headers: haHeaders() })
            if (!response.ok) throw new Error(`Home Assistant returned HTTP ${response.status}`)
            const states = await response.json() as Array<{ entity_id: string; state: string }>
            const result = Object.fromEntries(states.filter(item => allowed.has(item.entity_id)).map(item => [item.entity_id, item.state]))
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(result))
          } catch (error) {
            res.statusCode = 502
            res.end(String(error))
          }
        })
        server.middlewares.use('/local-ha/service', async (req, res) => {
          try {
            if (req.method !== 'POST') { res.statusCode = 405; res.end('POST required'); return }
            let body = ''
            req.on('data', chunk => { body += chunk })
            req.on('end', async () => {
              const payload = JSON.parse(body) as { domain: string; service: string; entity_id: string }
              const allowed = new Set(await configuredEntities())
              if (!allowed.has(payload.entity_id) || !['light', 'fan', 'switch'].includes(payload.domain) || !['turn_on', 'turn_off'].includes(payload.service)) {
                res.statusCode = 403
                res.end('Entity or service is not allowed by the dashboard configuration.')
                return
              }
              const response = await fetch(`${haUrl()}/api/services/${payload.domain}/${payload.service}`, {
                method: 'POST', headers: { ...haHeaders(), 'Content-Type': 'application/json' },
                body: JSON.stringify({ entity_id: payload.entity_id }),
              })
              res.statusCode = response.status
              res.setHeader('Content-Type', 'application/json')
              res.end(await response.text())
            })
          } catch (error) {
            res.statusCode = 502
            res.end(String(error))
          }
        })
      },
    },
  ],
  base: './',
  build: { outDir: 'dist/preview' },
})
