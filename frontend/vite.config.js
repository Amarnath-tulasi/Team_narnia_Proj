import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Proxies backend API endpoints directly to the existing untouched Flask server.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
      },
      '/topics': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
        // Let SPA handle /topics?category=... only if backend is unreachable;
        // Flask serves server-rendered deep dives for /topics/<id>.
        bypass(req) {
          if (req.url && /^\/topics\/\d+/.test(req.url)) {
            return undefined;
          }
          return '/index.html';
        },
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
          motion: ['gsap', 'framer-motion'],
          react: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
});
