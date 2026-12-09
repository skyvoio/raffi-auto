import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import runtimeErrorOverlay from '@replit/vite-plugin-runtime-error-modal';

// Static multi-page build for GitHub Pages.
// - `vite build` always uses base './' so the output works on any subpath
//   (username.github.io/raffi-auto/) or a custom domain.
// - Dev server uses BASE_PATH (Replit preview) and falls back to '/'.
const root = path.resolve(import.meta.dirname);
const PAGES = ['index', 'about', 'estimates', 'gallery', 'feedback', 'contact'];

export default defineConfig(async ({ command }) => {
  const isBuild = command === 'build';
  const port = Number(process.env.PORT || 5173);
  const devPlugins =
    !isBuild && process.env.REPL_ID !== undefined
      ? [
          await import('@replit/vite-plugin-cartographer').then((m) =>
            m.cartographer({ root: path.resolve(root, '..') }),
          ),
          await import('@replit/vite-plugin-dev-banner').then((m) => m.devBanner()),
        ]
      : [];

  return {
    base: isBuild ? './' : process.env.BASE_PATH || '/',
    plugins: [react(), tailwindcss(), ...(isBuild ? [] : [runtimeErrorOverlay()]), ...devPlugins],
    resolve: {
      alias: {
        '@': path.resolve(root, 'src'),
        '@assets': path.resolve(root, '..', '..', 'attached_assets'),
      },
      dedupe: ['react', 'react-dom'],
    },
    root,
    build: {
      outDir: path.resolve(root, 'dist/public'),
      emptyOutDir: true,
      rollupOptions: {
        input: Object.fromEntries(PAGES.map((p) => [p, path.resolve(root, `${p}.html`)])),
      },
    },
    server: { port, strictPort: true, host: '0.0.0.0', allowedHosts: true, fs: { strict: true } },
    preview: { port, host: '0.0.0.0', allowedHosts: true },
  };
});
