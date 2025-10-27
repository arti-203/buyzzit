// Required minimum config
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path';

export default defineConfig({
  plugins: [react({
    eslint: {
      configFile: './.eslintrc.cjs' // Point to your ESLint config
    }
  })],
})