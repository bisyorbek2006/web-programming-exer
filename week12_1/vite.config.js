import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/web-programming-exer/week12_1/build/' : '/',
  plugins: [react()],
  build: { outDir: 'build' },
}))
