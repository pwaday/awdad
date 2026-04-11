import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// When deploying to GitHub Pages under https://<user>.github.io/awdad/
// the built assets need the repo name as the base path. Locally we serve
// from the root, so only prefix in production builds.
const isProd = process.env.NODE_ENV === 'production'

export default defineConfig({
  base: isProd ? '/awdad/' : '/',
  plugins: [react(), tailwindcss()],
})
