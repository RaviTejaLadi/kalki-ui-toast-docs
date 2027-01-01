import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import * as path from 'path';

const useLocalToast = process.env.LOCAL_TOAST === '1';

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      ...(useLocalToast
        ? {
            'kalki-ui-toast': path.resolve(__dirname, '../kalki-ui-toast/dist/index.js'),
          }
        : {}),
    },
    dedupe: ['react', 'react-dom'],
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react/jsx-runtime'],
    exclude: useLocalToast ? ['kalki-ui-toast'] : [],
  },
  server: {
    port: 3030,
    open: false,
    fs: {
      allow: [path.resolve(__dirname, '..')],
    },
  },
});
