import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: '/dianfeng-rental/',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})
