import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // In development, /api is forwarded to the API so the browser sees one origin.
  server: { port: 3000, proxy: { '/api': 'http://localhost:8080' } },
})
