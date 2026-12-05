import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {defineConfig} from 'vite';
import {
  CANONICAL_PUBLIC_SITE_URL,
  SITEMAP_PUBLIC_ROUTES,
  generateRobotsTxt,
  generateSitemapXml,
  injectSeoIntoHtml,
  normalizePublicOrigin,
  routePathToSeoFilename,
} from './server/seoRenderer.ts';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and emits pre-rendered SEO route HTML,
      // robots.txt, and sitemap.xml for static hosts like InfinityFree.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const distIndexPath = path.join(distDir, 'index.html');
          if (fs.existsSync(distIndexPath)) {
            const siteOrigin = normalizePublicOrigin(
              process.env.VITE_PUBLIC_SITE_URL || process.env.PUBLIC_FRONTEND_URL,
              CANONICAL_PUBLIC_SITE_URL,
            );
            const baseIndexHtml = fs.readFileSync(distIndexPath, 'utf-8');

            fs.writeFileSync(path.join(distDir, 'robots.txt'), generateRobotsTxt(siteOrigin, false), 'utf-8');
            fs.writeFileSync(path.join(distDir, 'sitemap.xml'), generateSitemapXml(siteOrigin), 'utf-8');
            fs.writeFileSync(distIndexPath, injectSeoIntoHtml(baseIndexHtml, '/', siteOrigin), 'utf-8');

            const seoDir = path.join(distDir, '_seo');
            fs.mkdirSync(seoDir, {recursive: true});
            for (const route of SITEMAP_PUBLIC_ROUTES) {
              if (route.path === '/') continue;
              const filename = routePathToSeoFilename(route.path);
              const renderedHtml = injectSeoIntoHtml(baseIndexHtml, route.path, siteOrigin);
              fs.writeFileSync(path.join(seoDir, filename), renderedHtml, 'utf-8');
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
