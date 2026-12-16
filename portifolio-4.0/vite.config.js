import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from 'vite'
import fs from 'node:fs'

// Copia o index.html para 404.html após o build, para que o Vercel sirva
// o SPA (e o React Router trate a rota) em qualquer URL não encontrada.
function copyIndexTo404() {
  return {
    name: 'copy-index-to-404',
    closeBundle() {
      const distDir = new URL('./dist', import.meta.url).pathname
      const indexHtml = new URL('./dist/index.html', import.meta.url).pathname
      const errorHtml = new URL('./dist/404.html', import.meta.url).pathname
      if (fs.existsSync(indexHtml)) {
        fs.copyFileSync(indexHtml, errorHtml)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    copyIndexTo404(),
  ],
  resolve: {
    alias: {
      '@': new URL('./src', import.meta.url).pathname,
    },
  },
})
