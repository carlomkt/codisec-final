import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from "path";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const isDevelopment = mode === 'development';
  
  return {
    plugins: [
      react()
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    define: {
      '__IS_SANDBOX__': JSON.stringify(isDevelopment),
      'process.env.NODE_ENV': JSON.stringify(mode),
      'global': 'window',
    },
    optimizeDeps: {
      include: ['react', 'react-dom']
    },
    build: {
      sourcemap: true,
      rollupOptions: {
        external: ['react', 'react-dom'],
        output: {
          globals: {
            react: 'React',
            'react-dom': 'ReactDOM',
          },
        },
      },
    },
    server: {
      allowedHosts: [
        '.sandbox.golex.ai',
        'sandbox.golex.ai',
        '.prvw.live'
      ],
      host: true,
      cors: true
    },
    preview: {
      port: 5173,
      host: true,
      strictPort: true
    }
  }
})