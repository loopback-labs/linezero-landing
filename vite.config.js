import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base works for https://<org>.github.io/linezero-landing/ and any custom domain.
export default defineConfig({
  plugins: [react()],
  base: './',
});
