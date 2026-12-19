import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Dedicated ports so this project never collides with other local projects on 5173.
  server: { port: 5180, strictPort: true, open: false },
  preview: { port: 4180, strictPort: true },
  build: { chunkSizeWarningLimit: 700 },
});
