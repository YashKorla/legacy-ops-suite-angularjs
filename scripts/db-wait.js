const { createPool } = require('../server/database');

const timeoutMs = Math.max(1000, Number(process.env.DB_WAIT_TIMEOUT_MS || 60000));

async function main() {
  const pool = createPool({ connectionTimeoutMillis: 2000 });
  const deadline = Date.now() + timeoutMs;
  let lastError;

  try {
    while (Date.now() < deadline) {
      try {
        await pool.query('SELECT 1');
        console.log('PostgreSQL is ready.');
        return;
      } catch (error) {
        lastError = error;
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }
    throw lastError || new Error('Timed out waiting for PostgreSQL.');
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(`PostgreSQL did not become ready: ${error.message}`);
  process.exit(1);
});
