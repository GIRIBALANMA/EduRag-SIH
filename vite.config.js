import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { pdfRendererPlugin } from './vite/plugins/pdfRendererPlugin.js';
import { extractorApiPlugin } from './vite/plugins/extractorApiPlugin.js';
import { ragGeneratePlugin } from './vite/plugins/ragGeneratePlugin.js';

export default defineConfig({
  plugins: [
    react(),
    pdfRendererPlugin(),
    extractorApiPlugin(),
    ragGeneratePlugin()
  ],
  resolve: {
    alias: {
      '@': '/src'
    }
  },
  server: {
    port: 3000,
    host: '0.0.0.0'
  },
  build: {
    rollupOptions: {
      input: {
        main: './index.html',
        extractor: './extractor.html'
      }
    }
  }
});
