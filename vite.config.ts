import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Compatible with both root domains and GitHub Pages project subpaths (e.g. /repo-name/).
// Override with VITE_BASE_PATH=/your-repo/ during CI builds if needed, or keep './' for relative asset paths.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');

  return {
    plugins: [react()],
    base: env.VITE_BASE_PATH || './',
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom'],
            motion: ['framer-motion'],
            icons: ['lucide-react'],
          },
        },
      },
    },
  };
});
