const { Pool } = require('pg');
const config = require('./config');

function createPool(overrides) {
  const settings = Object.assign({}, config.database, overrides || {});
  const pool = new Pool({
    connectionString: settings.connectionString || config.databaseUrl,
    max: settings.max,
    idleTimeoutMillis: settings.idleTimeoutMillis,
    connectionTimeoutMillis: settings.connectionTimeoutMillis,
    application_name: settings.applicationName,
    ssl: settings.ssl ? { rejectUnauthorized: false } : false
  });

  pool.on('error', function reportIdleClientError(error) {
    console.error('Unexpected PostgreSQL pool error:', error.message);
  });

  return pool;
}

async function withTransaction(pool, work) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await work(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

module.exports = {
  createPool,
  withTransaction
};
