import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'preserve-entry-render-blocking',
      apply: 'build',
      // Vite rewrites the entry tag. Keep the incoming view transition
      // from capturing an empty React root while the entry is downloading.
      transformIndexHtml(html) {
        if (html.includes('blocking="render"')) return html
        return html.replace('<script type="module"', '<script type="module" blocking="render"')
      },
    },
  ],
})
