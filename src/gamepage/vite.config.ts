import { svelte } from '@sveltejs/vite-plugin-svelte';
import { resolve } from 'node:path';
import fs from 'node:fs';
import { defineConfig } from 'vite';

export default defineConfig({
  root: import.meta.dirname,
  plugins: [
    svelte(),
    {
      name: 'clean-and-rename-gamepage',
      buildStart() {
        const outDir = resolve(import.meta.dirname, '../../dist/client');
        const oldGamePage = resolve(outDir, 'gamepage.html');
        const gameAssets = resolve(outDir, 'assets/game');

        if (fs.existsSync(oldGamePage)) {
          fs.unlinkSync(oldGamePage);
        }
        if (fs.existsSync(gameAssets)) {
          fs.rmSync(gameAssets, { recursive: true, force: true });
        }
      },
      writeBundle() {
        const outDir = resolve(import.meta.dirname, '../../dist/client');
        const oldIndex = resolve(outDir, 'index.html');
        const newGamePage = resolve(outDir, 'gamepage.html');

        if (fs.existsSync(oldIndex)) {
          if (fs.existsSync(newGamePage)) {
            fs.unlinkSync(newGamePage);
          }
          fs.renameSync(oldIndex, newGamePage);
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
    assetsDir: 'assets/game',
    rolldownOptions: {
      output: {
        entryFileNames: 'assets/game/[name]-[hash].js',
        chunkFileNames: 'assets/game/[name]-[hash].js',
        assetFileNames: 'assets/game/[name]-[hash][extname]',
      },
    },
  },
});