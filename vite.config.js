import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(() => {
  const repoName = process.env.GITHUB_REPOSITORY
    ? process.env.GITHUB_REPOSITORY.split('/')[1]
    : 'abrar-active-dental';

  const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';

  return {
    base: isGitHubActions ? `/${repoName}/` : '/',
    plugins: [react()],
    server: {
      port: 3000,
      open: false,
    },
  };
});

