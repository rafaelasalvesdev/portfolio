// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Vite build configuration.
 * - react(): enables JSX transformation and Fast Refresh in development.
 * - tailwindcss(): compiles Tailwind CSS v4 utilities directly inside Vite.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
