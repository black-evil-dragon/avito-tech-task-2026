import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({

  server: {
    host: '0.0.0.0',
    port: 5173,
    hmr: {
      clientPort: 5173
    },
    watch: {
      usePolling: true,
      interval: 1000
    }
  },



  resolve: {
    alias: {
      "@app": path.resolve(__dirname, "./src/app"),
      "@shared": path.resolve(__dirname, "./src/shared"),
      "@entities": path.resolve(__dirname, "./src/entities"),
      "@features": path.resolve(__dirname, "./src/features"),
      "@widgets": path.resolve(__dirname, "./src/widgets"),
      "@pages": path.resolve(__dirname, "./src/pages"),

      "@styles": path.resolve(__dirname, "./src/app/styles"),
    },
    extensions: ['.ts', '.tsx', '.js', '.jsx', '.json', '.scss', '.css']
  },





  plugins: [
    react(),
    tailwindcss()
  ],
})
