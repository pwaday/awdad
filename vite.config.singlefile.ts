import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Build configuration that produces a single, fully self-contained
// index.html with all JS + CSS + assets inlined. The resulting file
// can be opened directly by double-clicking it (file:// URL) — no
// web server, npm install, or Node required.
//
// Run with: npx vite build --config vite.config.singlefile.ts
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile()],
  build: {
    outDir: 'dist-single',
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
    chunkSizeWarningLimit: 100_000_000,
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
})
