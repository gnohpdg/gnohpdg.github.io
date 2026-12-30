import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// relative base './' works seamlessly on both root domains and GitHub Pages subpaths
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
