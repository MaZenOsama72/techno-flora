import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'i18next', 'react-i18next'],
          motion: ['framer-motion', 'lenis'],
          gsap: ['gsap'],
          media: ['swiper', 'yet-another-react-lightbox'],
        },
      },
    },
  },
});
