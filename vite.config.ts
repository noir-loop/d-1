import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      allowedHosts: true as any,
      host: '0.0.0.0',
      // Disable HMR WebSocket in AI Studio runner to prevent connection errors and port 24678 conflicts
      hmr: false as const,
      ws: false as const,
      watch: null,
    },
  };
});
