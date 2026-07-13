const { spawnSync } = require('child_process');

if (String(process.env.ALLOW_DB_RESET || '').toLowerCase() !== 'true') {
  console.error('Database reset refused. Set ALLOW_DB_RESET=true to delete the V3 Docker volume.');
  process.exit(1);
}

const result = spawnSync('docker', ['compose', 'down', '--volumes'], {
  cwd: process.cwd(),
  stdio: 'inherit',
  shell: process.platform === 'win32'
});

process.exit(result.status === null ? 1 : result.status);
