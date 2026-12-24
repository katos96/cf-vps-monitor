import { execSync } from 'node:child_process';
execSync('npx wrangler deploy', { stdio: 'inherit' });
