import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // host: true → server bisa diakses dari perangkat lain di jaringan yang sama
  // (mis. HP via WiFi). Akses lewat http://<IP-komputer>:5173
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
})
