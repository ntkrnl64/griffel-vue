import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: {
        'griffel-vue': resolve(__dirname, 'src/index.ts'),
        'ssr': resolve(__dirname, 'src/ssr/index.ts'),
      },
      formats: ['es'],
    },
    rollupOptions: {
      external: ['vue', '@griffel/core'],
    },
  },
})
