import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/* The licence server sends no CORS headers, so the page reads CompKit's
   live version through a same-origin path. vercel.json does this rewrite
   in production; these two do it for `npm run dev` and `npm run preview`. */
const compkitRelease = {
  '/api/compkit-release': {
    target: 'https://compkit.kriscreates.co.uk',
    changeOrigin: true,
    rewrite: () => '/api/release.php?info',
  },
}

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5188,
    strictPort: true,
    proxy: compkitRelease,
  },
  preview: {
    port: 5189,
    proxy: compkitRelease,
  },
  /* School Chromebooks past their update date are stuck on old Chrome for
     good. Vite's default target is newer than that, so the script would not
     even parse there and the page never got past its loading screen. */
  build: {
    target: ['es2020', 'chrome87', 'edge88', 'firefox78', 'safari14'],
  },
})
