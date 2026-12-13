import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/updatedportfolio/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three'],
          'motion-vendor': ['motion', '@formkit/auto-animate'],
          'react-vendor': ['react', 'react-dom', 'lucide-react'],
        },
      },
    },
  },
})
