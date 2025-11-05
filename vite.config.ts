import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        ui: resolve(__dirname, 'src/ui.html'),
        code: resolve(__dirname, 'src/code.ts')
      },
      output: {
        entryFileNames: (chunkInfo) => {
          return chunkInfo.name === 'code' ? 'code.js' : '[name].js'
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'ui.html') {
            return 'ui.html'
          }
          return '[name].[ext]'
        }
      }
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  define: {
    'process.env': {}
  }
})
