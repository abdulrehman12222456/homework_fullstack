import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// During development every /api request is sent to the Express backend,
// so the login cookie works without any CORS setup.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
