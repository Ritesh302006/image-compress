import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-pdf-lib': ['pdf-lib'],
          'vendor-jspdf': ['jspdf'],
          'vendor-pdfjs': ['pdfjs-dist'],
          'vendor-utils': ['jszip', 'qrcode'],
        },
      },
    },
  },
});
