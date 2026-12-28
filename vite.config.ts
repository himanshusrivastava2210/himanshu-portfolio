import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Netlify sets URL at build time. Social previews need absolute image links.
const siteUrl = process.env.URL ?? ''

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    },
  ],
})
