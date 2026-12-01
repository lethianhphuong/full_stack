import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // vite.config không tự đọc .env vào process.env, nên phải loadEnv thì base mới nhận /demo.
  // Có base thì vào http://localhost:5173/ Vite tự chuyển sang /demo/ (giống qla).
  const env = loadEnv(mode, process.cwd(), '')
  const basename = (env.VITE_APP_BASENAME || '').replace(/\/+$/, '')

  return {
    base: `${basename}/`,
    server: {
      host: true, // Cho phép Docker container truy cập qua host.docker.internal
      port: 5173,
    },
    plugins: [
      react({
        jsxImportSource: '@emotion/react',
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
      dedupe: ['react', 'react-dom', '@emotion/react', '@emotion/styled', '@mui/material'],
    },
    css: {
      preprocessorOptions: {
        scss: {
          // Allow @use '@/styles/...' in SCSS files
          additionalData: `@use "@/styles/variables" as *; @use "@/styles/mixins" as *;`,
        },
      },
    },
    optimizeDeps: {
      include: [
        '@emotion/react',
        '@emotion/styled',
        '@mui/material/Tooltip',
        '@mui/material/Container',
        '@mui/material/styles',
        '@mui/system',
      ],
    },
  }
})
