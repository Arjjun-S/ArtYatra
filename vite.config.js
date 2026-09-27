import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/ArtYatra/',
  plugins: [react()],
  server: {
    port: 5173,
    host: true
  }
});
