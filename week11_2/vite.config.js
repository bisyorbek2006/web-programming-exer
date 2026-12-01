import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/web-programming-exer/week11_2/build/' : '/',
  plugins: [react()],
  build: { outDir: 'build' },
}))
