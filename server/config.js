const path = require('path');
const dotenv = require('dotenv');

dotenv.config({
  path: path.resolve(__dirname, '..', '.env'),
  quiet: true
});

function numberFromEnvironment(name, fallback) {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value >= 0 ? value : fallback;
}

function booleanFromEnvironment(name, fallback) {
  const value = process.env[name];
  if (value === undefined) {
    return fallback;
  }
  return String(value).toLowerCase() === 'true';
}

module.exports = {
  persistenceMode: String(process.env.PERSISTENCE_MODE || 'postgres').toLowerCase(),
  databaseUrl: process.env.DATABASE_URL || 'postgresql://legacyops_app:legacyops_dev@127.0.0.1:5432/legacyops',
  database: {
    max: numberFromEnvironment('DB_POOL_MAX', 10),
    idleTimeoutMillis: numberFromEnvironment('DB_IDLE_TIMEOUT_MS', 30000),
    connectionTimeoutMillis: numberFromEnvironment('DB_CONNECTION_TIMEOUT_MS', 5000),
    ssl: booleanFromEnvironment('DB_SSL', false),
    applicationName: process.env.DB_APPLICATION_NAME || 'legacyops-v3'
  }
};
