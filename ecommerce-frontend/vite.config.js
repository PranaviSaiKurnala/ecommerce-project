import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Any frontend network fetch hitting '/api' will automatically 
      // be forwarded safely to your Node.js backend port
      '/api': 'http://localhost:5000',
    },
  },
});