import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages: repo 75_hard → URL https://<user>.github.io/75_hard/
const base = '/75_hard/'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: { globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'] },
      manifest: {
        name: '75 Hard Tracker',
        short_name: '75 Hard',
        description: 'Daily tasks & progress tracker for 75 Hard',
        theme_color: '#7c3c2d',
        background_color: '#e8f0e3',
        display: 'standalone',
        orientation: 'portrait',
        scope: base,
        start_url: base,
        icons: [
          { src: `${base}favicon.svg`, sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
        ],
      },
    }),
  ],
  base,
})
