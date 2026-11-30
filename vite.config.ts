import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    // Si el puerto 3000 está ocupado, Vite se detiene y avisa en lugar de usar otro.
    strictPort: true,
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
})
