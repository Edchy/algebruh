import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { handleExplain } from './server/index';
import { handleSave } from './server/save';

/** Mounts POST /api/explain and the save file's /api/save, so `npm run dev` runs the app and both routes together. */
const spireAi: Plugin = {
  name: 'spire-ai',
  configureServer(server) {
    server.middlewares.use('/api/explain', (req, res) => void handleExplain(req, res));
    server.middlewares.use('/api/save', (req, res) => void handleSave(req, res));
  },
};

export default defineConfig({
  plugins: [react(), spireAi],
  test: { include: ['src/**/*.test.ts', 'server/**/*.test.ts'] },
} as never);
