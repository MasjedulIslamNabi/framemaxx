/// <reference types="node" />
import { defineConfig, Plugin } from 'vite';
import path from 'path';
import fs from 'fs';
import https from 'https';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';

/** Fetch a URL and return a Buffer, or null on failure. */
function fetchBuffer(url: string): Promise<Buffer | null> {
  return new Promise((resolve) => {
    const req = https.get(url, { timeout: 8000 }, (res) => {
      if (res.statusCode !== 200) { res.resume(); return resolve(null); }
      const chunks: Buffer[] = [];
      res.on('data', (c: Buffer) => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
    });
    req.on('error', () => resolve(null));
    req.on('timeout', () => { req.destroy(); resolve(null); });
  });
}

/**
 * Resolves `figma:asset/<hash>.<ext>` virtual imports ONLY during `vite build`.
 * In dev mode we do NOT intercept — Figma Make's own runtime handles it.
 *
 * Build-time priority:
 *  1. public/figma-assets/<filename>  — file committed to the repo
 *  2. Fetch from known Figma CDN URLs — automatic for CI / Vercel builds
 *  3. Empty transparent PNG data URL  — last-resort so build never fails
 */
function figmaAssetPlugin(): Plugin {
  let isBuild = false;

  return {
    name: 'figma-asset-resolver',

    configResolved(config) {
      isBuild = config.command === 'build';
    },

    resolveId(id: string) {
      // Only intercept during production build
      if (isBuild && id.startsWith('figma:asset/')) return '\0' + id;
    },

    async load(id: string) {
      if (!id.startsWith('\0figma:asset/')) return;

      const filename = id.replace('\0figma:asset/', '');
      const hash     = filename.replace(/\.[^.]+$/, '');
      const ext      = filename.split('.').pop() ?? 'png';
      const mime     = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : 'image/png';

      // 1️⃣  Local file committed to the repo
      const localPath = path.resolve(__dirname, 'public/figma-assets', filename);
      if (fs.existsSync(localPath)) {
        const b64 = fs.readFileSync(localPath).toString('base64');
        console.log(`[figma-asset] ✅  loaded ${filename} from local repo`);
        return `export default 'data:${mime};base64,${b64}';`;
      }

      // 2️⃣  Try Figma CDN URLs
      const cdnUrls = [
        `https://figma-alpha-api.s3.us-west-2.amazonaws.com/ws/asset/${hash}`,
        `https://figma-alpha-api.s3.us-west-2.amazonaws.com/ws/asset/${filename}`,
      ];

      for (const url of cdnUrls) {
        const buf = await fetchBuffer(url);
        if (buf && buf.length > 100) {
          const b64 = buf.toString('base64');
          console.log(`[figma-asset] ✅  fetched ${filename} from CDN`);
          return `export default 'data:${mime};base64,${b64}';`;
        }
      }

      // 3️⃣  Last resort — 1×1 transparent PNG so the build never crashes
      console.warn(`[figma-asset] ⚠️  ${filename} not found — using transparent fallback`);
      const transparentPng = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
      return `export default 'data:image/png;base64,${transparentPng}';`;
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    figmaAssetPlugin(),
  ],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
});
