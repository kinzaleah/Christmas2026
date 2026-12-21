import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  // GitHub Pages serves the site from https://kinzaleah.github.io/Christmas2026/
  base: command === 'build' || isPreview ? '/Christmas2026/' : '/',
}))
