import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(() => {
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
      proxy: {
        '/supaproxy': {
          target: 'https://lodeqleukaoshzarebxu.supabase.co',
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/supaproxy/, ''),
        },
        '/api': {
          target: 'https://analisisinteligente.vercel.app', // Production Vercel App
          changeOrigin: true,
          secure: true,
        }
      }
    },
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    }
  };
});
