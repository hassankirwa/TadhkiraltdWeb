import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `npm run build` makes the deployable site in dist/ (every page pre-rendered to HTML).
export default defineConfig({
  plugins: [react()],
  build: { outDir: 'dist' },
})
