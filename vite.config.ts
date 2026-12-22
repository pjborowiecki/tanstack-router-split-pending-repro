import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Stands in for a slow network: the chunk of /posts takes 3 seconds.
const slowPostsChunk = (): Plugin => ({
  name: 'slow-posts-chunk',
  configurePreviewServer(server) {
    server.middlewares.use((req, _res, next) => {
      setTimeout(next, req.originalUrl?.includes('_layout.posts-') ? 3000 : 0)
    })
  },
})

export default defineConfig({
  plugins: [
    slowPostsChunk(),
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
      codeSplittingOptions: {
        defaultBehavior: [
          ['component', 'pendingComponent'],
          ['errorComponent'],
          ['notFoundComponent'],
        ],
      },
    }),
    react(),
  ],
})
