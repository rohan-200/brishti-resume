import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/brishti-resume/', // Change if your GitHub repo has a different name
});
