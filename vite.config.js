// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: set base to "/<REPO_NAME>/"
export default defineConfig({
  plugins: [react()],
  base: '/dwd-site/',
})
