import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        etusivu: resolve(import.meta.dirname, 'index.html'),
        konenako: resolve(import.meta.dirname, 'konenako.html'),
        mittarit: resolve(import.meta.dirname, 'mittarit.html'),
        ohjelmistot: resolve(import.meta.dirname, 'ohjelmistot.html'),
        resurssit: resolve(import.meta.dirname, 'resurssit.html'),
        sawpro: resolve(import.meta.dirname, 'sawpro.html'),
        vera: resolve(import.meta.dirname, 'vera.html'),
        konsultointi: resolve(import.meta.dirname, 'konsultointi.html'),
      },
    },
  },
})
