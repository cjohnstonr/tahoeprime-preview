import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Inline the built CSS into a <style> tag and drop the external <link rel=stylesheet>
// (perf round-7). The whole stylesheet is ~7KB gzip; inlining it removes a
// render-blocking round-trip that was gating the LCP hero poster's paint in
// Lighthouse's simulated mobile trace. Single Tailwind CSS file, so one inline covers
// the whole app (incl. the lazy chunks, which carry no separate CSS).
function inlineCss(): Plugin {
  return {
    name: 'inline-css',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      if (!ctx?.bundle) return html
      const cssKey = Object.keys(ctx.bundle).find((k) => k.endsWith('.css'))
      if (!cssKey) return html
      const asset = ctx.bundle[cssKey] as { source?: string | Uint8Array }
      const raw = asset.source ?? ''
      const css = typeof raw === 'string' ? raw : Buffer.from(raw).toString('utf8')
      return html
        .replace(/\s*<link[^>]*rel="stylesheet"[^>]*>/i, '')
        .replace('</head>', `    <style>${css}</style>\n  </head>`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), inlineCss()],
})
