import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    sourcemap: false, // ไม่เปิดเผย source code ใน production
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://192.168.1.117:3000',
        changeOrigin: true,
      },
    },
  },
})