import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // keep CRA's output folder so firebase.json ("public": "build") still works
    outDir: 'build',
  },
  server: {
    port: 3000,
  },
});
