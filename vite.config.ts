import { defineConfig, type Plugin } from 'vite';
import { scanClaudeCodeHistory } from './src/server/scan-transcripts.ts';

function claudeCodeStatsPlugin(): Plugin {
  return {
    name: 'claude-code-wrapped-stats',
    configureServer(server) {
      server.middlewares.use('/api/stats', async (_req, res) => {
        try {
          const stats = await scanClaudeCodeHistory();
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(stats));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: String(err) }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [claudeCodeStatsPlugin()],
});
