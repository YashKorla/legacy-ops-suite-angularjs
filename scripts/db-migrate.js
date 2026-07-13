const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { createPool, withTransaction } = require('../server/database');

const migrationsDir = path.resolve(__dirname, '..', 'database', 'migrations');

function checksum(source) {
  return crypto.createHash('sha256').update(source).digest('hex');
}

function migrationFiles(direction) {
  const suffix = `.${direction}.sql`;
  return fs.readdirSync(migrationsDir)
    .filter((name) => name.endsWith(suffix))
    .sort();
}

async function ensureMigrationTable(pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS schema_migration (
      migration_name text PRIMARY KEY,
      checksum text NOT NULL,
      applied_at timestamptz NOT NULL DEFAULT now()
    )
  `);
}

async function migrateUp(pool) {
  const appliedResult = await pool.query('SELECT migration_name, checksum FROM schema_migration');
  const applied = new Map(appliedResult.rows.map((row) => [row.migration_name, row.checksum]));

  for (const fileName of migrationFiles('up')) {
    const migrationName = fileName.replace(/\.up\.sql$/, '');
    const source = fs.readFileSync(path.join(migrationsDir, fileName), 'utf8');
    const sourceChecksum = checksum(source);

    if (applied.has(migrationName)) {
      if (applied.get(migrationName) !== sourceChecksum) {
        throw new Error(`Applied migration checksum changed: ${migrationName}`);
      }
      console.log(`Migration already applied: ${migrationName}`);
      continue;
    }

    await withTransaction(pool, async function applyMigration(client) {
      await client.query(source);
      await client.query(
        'INSERT INTO schema_migration (migration_name, checksum) VALUES ($1, $2)',
        [migrationName, sourceChecksum]
      );
    });
    console.log(`Applied migration: ${migrationName}`);
  }
}

async function migrateDown(pool) {
  const result = await pool.query(`
    SELECT migration_name
    FROM schema_migration
    ORDER BY applied_at DESC, migration_name DESC
    LIMIT 1
  `);
  if (!result.rows.length) {
    console.log('No migration is available to roll back.');
    return;
  }

  const migrationName = result.rows[0].migration_name;
  const downPath = path.join(migrationsDir, `${migrationName}.down.sql`);
  if (!fs.existsSync(downPath)) {
    throw new Error(`Rollback file not found for ${migrationName}`);
  }

  const source = fs.readFileSync(downPath, 'utf8');
  await withTransaction(pool, async function rollBackMigration(client) {
    await client.query(source);
    await client.query('DELETE FROM schema_migration WHERE migration_name = $1', [migrationName]);
  });
  console.log(`Rolled back migration: ${migrationName}`);
}

async function main() {
  const direction = String(process.argv[2] || 'up').toLowerCase();
  const pool = createPool();
  try {
    await ensureMigrationTable(pool);
    if (direction === 'up') {
      await migrateUp(pool);
    } else if (direction === 'down') {
      await migrateDown(pool);
    } else {
      throw new Error(`Unsupported migration direction: ${direction}`);
    }
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
