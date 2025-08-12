import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Replace with your Herd Laravel domain
const API_URL = 'https://backend.test'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: API_URL,
        changeOrigin: true,
        secure: false, // if using self-signed SSL in Herd
      },
    },
  },
})
