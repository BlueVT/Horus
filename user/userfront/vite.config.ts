// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths'; // 👈 import the plugin

export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(), // 👈 add it to the list
  ],
});