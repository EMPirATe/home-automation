import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwind()],
  build: {
    outDir: 'dist/card',
    lib: { entry: 'src/home-assistant.tsx', formats: ['es'], fileName: () => 'home-dashboard.js' },
  },
})
