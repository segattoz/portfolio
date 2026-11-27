import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  build: {
    rollupOptions: {
      output: {
        onlyExplicitManualChunks: true,
        manualChunks(id) {
          // WebGL fica fora da entrada inicial. Separar renderer e núcleo facilita cache e inspeção.
          const normalized = id.replaceAll('\\', '/');
          if (normalized.includes('/node_modules/three/'))
            return normalized.includes('three.core') ? 'three-core' : 'three-renderer';
          if (
            normalized.includes('/@react-three/fiber/') ||
            normalized.includes('/react-reconciler/')
          )
            return 'react-three';
        },
      },
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'preview-prerendered-routes',
      configurePreviewServer(server) {
        // O preview SPA do Vite usa a home como fallback. Aqui servimos o HTML da URL,
        // reproduzindo um host estático e permitindo validar a hidratação de cada estudo.
        server.middlewares.use((request, response, next) => {
          const requestPath = (request.url || '/').split('?')[0];
          const base = server.config.base;
          const pathname = requestPath.startsWith(base)
            ? '/' + requestPath.slice(base.length)
            : requestPath;
          if (!pathname.includes('.') && pathname !== '/') {
            const candidate = resolve('dist', `.${pathname}`, 'index.html');
            if (
              candidate.startsWith(resolve('dist') + '/') ||
              candidate.startsWith(resolve('dist') + '\\')
            ) {
              if (existsSync(candidate))
                request.url = `${base}${pathname.replace(/^\/|\/$/g, '')}/index.html`;
              else {
                response.statusCode = 404;
                response.setHeader('Content-Type', 'text/html; charset=utf-8');
                response.end(readFileSync(resolve('dist', '404.html')));
                return;
              }
            }
          }
          next();
        });
      },
    },
  ],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});
