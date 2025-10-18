import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    base: '/',
    resolve: {
        alias: {
            '@': '/src', // Simplifies imports (e.g., '@/components/Navbar')
        },
    },
    server: {
        port: 5173,
        open: true,
    },
});