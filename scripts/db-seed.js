const fs = require('fs');
const path = require('path');
const { createPool, withTransaction } = require('../server/database');
const { extraDataFromRecord } = require('../server/data/record-mapper');

const fixturePath = path.resolve(__dirname, '..', 'server', 'fixtures', 'legacy-data.json');
const passwordHash = '$2b$10$S6beYsr3mt9/W3c4CRmyVedv3XU3Q4kQJ9uvjypvhXu41mH3hjme2';
const permissions = ['read', 'create', 'update', 'delete', 'approve', 'export'];
const roles = {
  admin: permissions,
  manager: ['read', 'create', 'update', 'approve', 'export'],
  auditor: ['read', 'export']
};
const users = [
  { id: 'USR-1001', username: 'modernizer', displayName: 'Modernizer', role: 'manager' },
  { id: 'USR-1002', username: 'audit.user', displayName: 'Audit User', role: 'auditor' },
  { id: 'USR-1003', username: 'admin', displayName: 'Administrator', role: 'admin' }
];

async function seedSecurity(client) {
  for (const permission of permissions) {
    await client.query(`
      INSERT INTO app_permission (permission_key, display_name, description)
      VALUES ($1, $2, $3)
      ON CONFLICT (permission_key) DO UPDATE
      SET display_name = EXCLUDED.display_name, description = EXCLUDED.description
    `, [permission, permission[0].toUpperCase() + permission.slice(1), `${permission} legacy records`]);
  }

  for (const [role, rolePermissions] of Object.entries(roles)) {
    await client.query(`
      INSERT INTO app_role (role_key, display_name, description)
      VALUES ($1, $2, $3)
      ON CONFLICT (role_key) DO UPDATE
      SET display_name = EXCLUDED.display_name, description = EXCLUDED.description
    `, [role, role[0].toUpperCase() + role.slice(1), `${role} role for LegacyOps V3`]);
    await client.query('DELETE FROM role_permission WHERE role_key = $1', [role]);
    for (const permission of rolePermissions) {
      await client.query(
        'INSERT INTO role_permission (role_key, permission_key) VALUES ($1, $2)',
        [role, permission]
      );
    }
  }

  for (const user of users) {
    await client.query(`
      INSERT INTO app_user (user_id, username, password_hash, display_name, active, profile_data)
      VALUES ($1, $2, $3, $4, true, $5::jsonb)
      ON CONFLICT (user_id) DO UPDATE SET
        username = EXCLUDED.username,
        password_hash = EXCLUDED.password_hash,
        display_name = EXCLUDED.display_name,
        active = true,
        profile_data = EXCLUDED.profile_data
    `, [user.id, user.username, passwordHash, user.displayName, JSON.stringify({ seeded: true })]);
    await client.query('DELETE FROM user_role WHERE user_id = $1', [user.id]);
    await client.query(
      'INSERT INTO user_role (user_id, role_key) VALUES ($1, $2)',
      [user.id, user.role]
    );
  }
}

async function seedRegistry(client, fixtures) {
  for (let domainIndex = 0; domainIndex < fixtures.registry.domains.length; domainIndex += 1) {
    const domain = fixtures.registry.domains[domainIndex];
    await client.query(`
      INSERT INTO legacy_domain (domain_key, name, owner_group, ordinal, metadata)
      VALUES ($1, $2, $3, $4, $5::jsonb)
      ON CONFLICT (domain_key) DO UPDATE SET
        name = EXCLUDED.name,
        owner_group = EXCLUDED.owner_group,
        ordinal = EXCLUDED.ordinal,
        metadata = EXCLUDED.metadata
    `, [domain.key, domain.name, domain.owner, domainIndex + 1, JSON.stringify({ seedVersion: 'v3' })]);

    for (const feature of domain.features) {
      await client.query(`
        INSERT INTO legacy_feature (
          domain_key, feature_key, name, description, service_name, controller_name,
          template_url, legacy_code, route_weight, ui_variant, service_style,
          route_depth, uses_modal, uses_resource, complexity_score, metadata
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10, $11,
          $12, $13, $14, $15, $16::jsonb
        )
        ON CONFLICT (domain_key, feature_key) DO UPDATE SET
          name = EXCLUDED.name,
          description = EXCLUDED.description,
          service_name = EXCLUDED.service_name,
          controller_name = EXCLUDED.controller_name,
          template_url = EXCLUDED.template_url,
          legacy_code = EXCLUDED.legacy_code,
          route_weight = EXCLUDED.route_weight,
          ui_variant = EXCLUDED.ui_variant,
          service_style = EXCLUDED.service_style,
          route_depth = EXCLUDED.route_depth,
          uses_modal = EXCLUDED.uses_modal,
          uses_resource = EXCLUDED.uses_resource,
          complexity_score = EXCLUDED.complexity_score,
          metadata = EXCLUDED.metadata
      `, [
        domain.key, feature.key, feature.name, feature.description, feature.serviceName,
        feature.controllerName, feature.templateUrl, feature.legacyCode, feature.routeWeight,
        feature.uiVariant, feature.serviceStyle, feature.routeDepth, feature.usesModal,
        feature.usesResource, feature.complexityScore, JSON.stringify({ owner: domain.owner })
      ]);
    }
  }
}

async function seedRecords(client, fixtures) {
  for (const [key, records] of Object.entries(fixtures.records)) {
    for (const record of records) {
      await client.query(`
        INSERT INTO legacy_record (
          id, domain_key, feature_key, title, owner, status, amount, currency,
          region, priority, legacy_code, source_system, extra_data, updated_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8,
          $9, $10, $11, $12, $13::jsonb, $14
        )
        ON CONFLICT (id) DO UPDATE SET
          domain_key = EXCLUDED.domain_key,
          feature_key = EXCLUDED.feature_key,
          title = EXCLUDED.title,
          owner = EXCLUDED.owner,
          status = EXCLUDED.status,
          amount = EXCLUDED.amount,
          currency = EXCLUDED.currency,
          region = EXCLUDED.region,
          priority = EXCLUDED.priority,
          legacy_code = EXCLUDED.legacy_code,
          source_system = EXCLUDED.source_system,
          extra_data = EXCLUDED.extra_data,
          updated_at = EXCLUDED.updated_at
      `, [
        record.id, record.domain, record.feature, record.title, record.owner, record.status,
        record.amount, record.currency, record.region, record.priority, record.legacyCode,
        record.sourceSystem, JSON.stringify(extraDataFromRecord(record)), record.updatedAt
      ]);
      await client.query('DELETE FROM legacy_record_comment WHERE record_id = $1', [record.id]);
      if (record.comments && record.comments.length) {
        await client.query(`
          INSERT INTO legacy_record_comment (record_id, ordinal, body)
          SELECT $1, ordinal::integer, body
          FROM unnest($2::text[]) WITH ORDINALITY AS comment(body, ordinal)
        `, [record.id, record.comments]);
      }
    }

    const complexityModel = fixtures.complexityModels[key];
    const [domain, feature] = key.split(':');
    await client.query(`
      INSERT INTO complexity_model (domain_key, feature_key, payload)
      VALUES ($1, $2, $3::jsonb)
      ON CONFLICT (domain_key, feature_key) DO UPDATE SET
        payload = EXCLUDED.payload,
        updated_at = now()
    `, [domain, feature, JSON.stringify(complexityModel)]);
  }
}

async function main() {
  const fixtures = JSON.parse(fs.readFileSync(fixturePath, 'utf8'));
  const pool = createPool();
  try {
    await withTransaction(pool, async function seedTransaction(client) {
      await client.query("SELECT set_config('app.disable_audit', 'on', true)");
      await client.query("SELECT set_config('app.disable_touch', 'on', true)");
      await seedSecurity(client);
      await seedRegistry(client, fixtures);
      await seedRecords(client, fixtures);
    });
    console.log(`Seeded ${fixtures.registry.domains.length} domains, ${fixtures.registry.metrics.featureCount} features, and 5184 records.`);
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
