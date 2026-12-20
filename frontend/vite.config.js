import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/github-contributions': {
        target: 'https://github.com',
        changeOrigin: true,
        rewrite: () => '/users/foysalahamed2002/contributions',
      },
    },
    watch: {
      ignored: ['**/*.tmp', '**/public/assets/**'],
    },
  },
})
