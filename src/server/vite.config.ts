import { defineConfig } from 'vite';
import { builtinModules } from 'node:module';
import path from 'node:path';

export default defineConfig({
    root: import.meta.dirname,
    ssr: {
        noExternal: true,
    },
    build: {
        ssr: path.resolve(import.meta.dirname, 'index.ts'),
        outDir: '../../dist/server',
        emptyOutDir: false,
        target: 'node22',
        sourcemap: true,
        rolldownOptions: {
            external: [
                ...builtinModules,
                ...builtinModules.map((mod) => `node:${mod}`),
            ],
            output: {
                format: 'cjs',
                entryFileNames: 'index.cjs',
                codeSplitting: false,
            },
        },
    },
});