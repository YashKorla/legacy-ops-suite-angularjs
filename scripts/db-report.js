const fs = require('fs');
const path = require('path');
const { createPool } = require('../server/database');

async function main() {
  const pool = createPool();
  try {
    const result = await pool.query(`
      SELECT
        current_database() AS database_name,
        current_setting('server_version') AS server_version,
        (SELECT count(*)::integer FROM legacy_domain) AS domains,
        (SELECT count(*)::integer FROM legacy_feature) AS features,
        (SELECT count(*)::integer FROM legacy_record) AS records,
        (SELECT count(*)::integer FROM complexity_model) AS complexity_models,
        (SELECT count(*)::integer FROM app_user) AS users,
        (SELECT count(*)::integer FROM audit_event) AS audit_events,
        (SELECT count(*)::integer FROM schema_migration) AS migrations
    `);
    const report = Object.assign({ generatedAt: new Date().toISOString() }, result.rows[0]);
    const reportDir = path.resolve(__dirname, '..', 'database', 'reports');
    fs.mkdirSync(reportDir, { recursive: true });
    fs.writeFileSync(path.join(reportDir, 'latest.json'), JSON.stringify(report, null, 2) + '\n');
    console.log('LegacyOps V3 database report');
    Object.entries(report).forEach(([key, value]) => console.log(`${key}: ${value}`));

    if (report.domains !== 12 || report.features !== 216 || report.records < 5184 || report.complexity_models !== 216) {
      throw new Error('Database report failed expected fixture-count validation.');
    }
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
