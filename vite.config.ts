import { defineConfig, type PluginOption, type UserConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(async () => {
  const plugins: PluginOption[] = [];
  const serverConfig: UserConfig['server'] = {
    host: '127.0.0.1',
    port: 4175,
    strictPort: true,
  };


  plugins.push(react(), tailwindcss());

  return {
    base: './',
    plugins,
    server: serverConfig,
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: false,
    },
  };
});
