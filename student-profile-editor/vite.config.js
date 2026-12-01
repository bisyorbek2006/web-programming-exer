import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/web-programming-exer/student-profile-editor/build/' : '/',
  plugins: [react()],
  build: {
    outDir: 'build',
  },
}))
