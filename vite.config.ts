import { defineConfig } from 'vite'

export default defineConfig({
  appType: 'mpa',
  build: { rollupOptions: { input: ['index.html', 'n.html'] } },
  plugins: [
    {
      // Vercel's cleanUrls serves n.html at /n. Do the same locally.
      name: 'clean-urls',
      configureServer: (s) => void s.middlewares.use(n),
      configurePreviewServer: (s) => void s.middlewares.use(n),
    },
  ],
})

function n(req: { url?: string }, _res: unknown, next: () => void) {
  if (req.url === '/n') req.url = '/n.html'
  next()
}
