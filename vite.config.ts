import preact from '@preact/preset-vite'
import { defineConfig } from 'vite'

// GitHub Pages serves the site from https://wbruntra.github.io/cave-talk/
const PAGES_BASE = '/cave-talk/'

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? PAGES_BASE : '/',
  plugins: [preact()],
}))
