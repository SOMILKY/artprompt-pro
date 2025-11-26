import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // This allows process.env.API_KEY to work in the browser for this simple deployment.
    // WARNING: In a real production app, never expose API keys in client-side code.
    // For Vercel, this will pull from the Environment Variables you set in the Vercel Dashboard.
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY)
  }
});