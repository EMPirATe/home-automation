import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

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
      },
    },
  ],
  base: './',
  build: { outDir: 'dist/preview' },
})
