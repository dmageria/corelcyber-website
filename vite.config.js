import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  input: {
    main: resolve(import.meta.dirname, 'index.html'),
    downloads: resolve(import.meta.dirname, 'downloads.html'),
    onlineServices: resolve(import.meta.dirname, 'online-services.html'),
  },
})
