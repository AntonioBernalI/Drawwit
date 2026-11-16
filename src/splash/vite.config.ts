import { svelte } from '@sveltejs/vite-plugin-svelte';
import { resolve } from 'node:path';
import fs from 'node:fs';
import { defineConfig } from 'vite';

export default defineConfig({
  root: import.meta.dirname, // Le indica a Vite que la raíz de este build es src/splash
  plugins: [
    svelte(),
    {
      name: 'clean-and-rename-splash',
      buildStart() {
        const outDir = resolve(import.meta.dirname, '../../dist/client');
        const oldSplash = resolve(outDir, 'splash.html');
        const splashAssets = resolve(outDir, 'assets/splash');

        if (fs.existsSync(oldSplash)) {
          fs.unlinkSync(oldSplash);
        }
        if (fs.existsSync(splashAssets)) {
          fs.rmSync(splashAssets, { recursive: true, force: true });
        }
      },
      writeBundle() {
        const outDir = resolve(import.meta.dirname, '../../dist/client');
        const oldIndex = resolve(outDir, 'index.html');
        const newSplash = resolve(outDir, 'splash.html');

        if (fs.existsSync(oldIndex)) {
          if (fs.existsSync(newSplash)) {
            fs.unlinkSync(newSplash);
          }
          fs.renameSync(oldIndex, newSplash);
        }
      },
    },
  ],
  resolve: {
    conditions: ['browser'],
  },
  build: {
    outDir: resolve(import.meta.dirname, '../../dist/client'),
    emptyOutDir: false,
    assetsDir: 'assets/splash',
    rolldownOptions: {
      output: {
        entryFileNames: 'assets/splash/[name]-[hash].js',
        chunkFileNames: 'assets/splash/[name]-[hash].js',
        assetFileNames: 'assets/splash/[name]-[hash][extname]',
      },
    },
  },
});