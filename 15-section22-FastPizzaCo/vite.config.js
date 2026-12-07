import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // Polling keeps HMR reliable when native file-system events are dropped.
      usePolling: true,
      interval: 100,
    },
  },
})
