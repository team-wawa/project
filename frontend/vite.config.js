import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // 같은 와이파이의 폰에서 접속 테스트할 수 있게
    port: 5173,
  },
})
