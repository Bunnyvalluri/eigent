import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    resolve: {
      alias: {
        '@': path.join(__dirname, 'src')
      },
    },
    optimizeDeps: {
      exclude: ['@stackframe/react'],
      force: true,
    },
    plugins: [
      react(),
      // NO ELECTRON PLUGIN
    ],
    build: {
      outDir: 'dist-web', // Separate output directory
    },
    server: {
      port: 5173,
    }
  }
})
