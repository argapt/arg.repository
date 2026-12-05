// Bundle entri video menjadi satu skrip IIFE (bisa dibuka lewat file://).
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('../src', import.meta.url)) } },
  publicDir: false,
  build: {
    target: 'es2022',
    outDir: fileURLToPath(new URL('../.kota-dist', import.meta.url)),
    emptyOutDir: true,
    minify: true,
    lib: { entry: fileURLToPath(new URL('./kota-video.ts', import.meta.url)), name: 'KotaKecil', formats: ['iife'], fileName: () => 'kota-kecil.js' },
  },
});
