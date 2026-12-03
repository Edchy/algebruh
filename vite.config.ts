import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { handleExplain } from './server/index';

/** Mounts POST /api/explain, so `npm run dev` runs the app and the AI route together. */
const spireAi: Plugin = {
  name: 'spire-ai',
  configureServer(server) {
    server.middlewares.use('/api/explain', (req, res) => void handleExplain(req, res));
  },
};

export default defineConfig({
  plugins: [react(), spireAi],
  test: { include: ['src/**/*.test.ts', 'server/**/*.test.ts'] },
} as never);
