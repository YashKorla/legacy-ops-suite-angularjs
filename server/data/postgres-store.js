const bcrypt = require('bcryptjs');
const { createPool, withTransaction } = require('../database');
const { dataError } = require('./errors');
const { extraDataFromRecord, mapRecordRow } = require('./record-mapper');

const recordProjection = `
  r.*,
  COALESCE(
    jsonb_agg(c.body ORDER BY c.ordinal) FILTER (WHERE c.comment_id IS NOT NULL),
    '[]'::jsonb
  ) AS comments
`;

function actorFromPayload(payload) {
  return String(
    (payload && (payload.actor || payload.changedBy || payload.updatedBy)) ||
    'modernizer'
  );
}

function cleanRecordPayload(domain, feature, payload, id) {
  const source = payload || {};
  return {
    id,
    domain,
    feature,
    title: String(source.title || 'Untitled legacy record'),
    owner: String(source.owner || 'Modernizer'),
    status: String(source.status || 'draft').toLowerCase(),
    amount: Number(source.amount || 0),
    currency: String(source.currency || 'USD').toUpperCase().slice(0, 3),
    region: String(source.region || 'Unknown'),
    priority: String(source.priority || 'Low'),
    legacyCode: String(source.legacyCode || id.replace(/-/g, '_')),
    sourceSystem: String(source.sourceSystem || 'LEGACYOPS_V3'),
    updatedAt: source.updatedAt || new Date().toISOString(),
    comments: Array.isArray(source.comments) ? source.comments.map(String) : [],
    extraData: extraDataFromRecord(source)
  };
}

async function replaceComments(client, recordId, comments) {
  await client.query('DELETE FROM legacy_record_comment WHERE record_id = $1', [recordId]);
  for (let index = 0; index < comments.length; index += 1) {
    await client.query(
      'INSERT INTO legacy_record_comment (record_id, ordinal, body) VALUES ($1, $2, $3)',
      [recordId, index + 1, comments[index]]
    );
  }
}

async function selectRecord(client, domain, feature, id) {
  const result = await client.query(`
    SELECT ${recordProjection}
    FROM legacy_record r
    LEFT JOIN legacy_record_comment c ON c.record_id = r.id
    WHERE r.domain_key = $1 AND r.feature_key = $2 AND r.id = $3
    GROUP BY r.id
  `, [domain, feature, id]);
  return mapRecordRow(result.rows[0]);
}

function createPostgresStore(options) {
  const pool = options && options.pool ? options.pool : createPool();
  const ownsPool = !(options && options.pool);

  return {
    mode: 'postgres',
    pool,

    async initialize() {
      await pool.query('SELECT 1 AS ready');
    },

    async authenticate(username, password) {
      const result = await pool.query(`
        SELECT
          u.user_id,
          u.username,
          u.password_hash,
          u.display_name,
          array_agg(ur.role_key ORDER BY ur.role_key) AS roles
        FROM app_user u
        JOIN user_role ur ON ur.user_id = u.user_id
        WHERE lower(u.username) = lower($1) AND u.active = true
        GROUP BY u.user_id
      `, [String(username || '')]);
      const row = result.rows[0];

      if (!row || !(await bcrypt.compare(String(password || ''), row.password_hash))) {
        throw dataError('Invalid username or password.', 401, 'INVALID_CREDENTIALS');
      }

      return {
        id: row.user_id,
        username: row.username,
        displayName: row.display_name,
        role: row.roles[0]
      };
    },

    async getRegistry() {
      const [domainResult, featureResult] = await Promise.all([
        pool.query('SELECT * FROM legacy_domain ORDER BY ordinal'),
        pool.query('SELECT * FROM legacy_feature ORDER BY domain_key, route_weight'),
      ]);
      const featureMap = featureResult.rows.reduce(function groupFeatures(result, row) {
        result[row.domain_key] = result[row.domain_key] || [];
        result[row.domain_key].push({
          key: row.feature_key,
          name: row.name,
          description: row.description,
          serviceName: row.service_name,
          controllerName: row.controller_name,
          templateUrl: row.template_url,
          legacyCode: row.legacy_code,
          routeWeight: row.route_weight,
          uiVariant: row.ui_variant,
          serviceStyle: row.service_style,
          routeDepth: row.route_depth,
          usesModal: row.uses_modal,
          usesResource: row.uses_resource,
          complexityScore: row.complexity_score
        });
        return result;
      }, {});

      return {
        metrics: {
          domainCount: domainResult.rows.length,
          featureCount: featureResult.rows.length,
          uiVariantCount: new Set(featureResult.rows.map((row) => row.ui_variant)).size,
          serviceStyleCount: new Set(featureResult.rows.map((row) => row.service_style)).size,
          generatedAt: '2026-07-09T00:00:00.000Z'
        },
        domains: domainResult.rows.map((row) => ({
          key: row.domain_key,
          name: row.name,
          owner: row.owner_group,
          features: featureMap[row.domain_key] || []
        }))
      };
    },

    async getDashboard() {
      const [counts, variants, recent] = await Promise.all([
        pool.query(`
          SELECT
            (SELECT count(*)::integer FROM legacy_domain) AS domains,
            (SELECT count(*)::integer FROM legacy_feature) AS features,
            (SELECT count(*)::integer FROM legacy_record) AS records
        `),
        pool.query('SELECT count(DISTINCT ui_variant)::integer AS count FROM legacy_feature'),
        pool.query(`
          SELECT r.updated_at, d.name AS area, f.name AS feature_name, r.id, r.status
          FROM legacy_record r
          JOIN legacy_domain d ON d.domain_key = r.domain_key
          JOIN legacy_feature f
            ON f.domain_key = r.domain_key AND f.feature_key = r.feature_key
          ORDER BY r.updated_at DESC, r.id
          LIMIT 30
        `)
      ]);
      const values = counts.rows[0];
      return {
        metrics: [
          { label: 'Domains', value: values.domains, hint: 'enterprise areas' },
          { label: 'Features', value: values.features, hint: 'legacy workspaces' },
          { label: 'Mock Records', value: values.records, hint: 'database rows' },
          { label: 'UI Variants', value: variants.rows[0].count, hint: 'screen patterns' }
        ],
        recentActivity: recent.rows.map((row) => ({
          when: row.updated_at.toISOString(),
          area: row.area,
          event: `${row.feature_name} ${row.id}`,
          status: row.status
        }))
      };
    },

    async listRecords(domain, feature, options) {
      const page = Math.max(1, Number(options.page || 1));
      const pageSize = Math.max(1, Math.min(100, Number(options.pageSize || 15)));
      const query = String(options.q || '');
      const status = String(options.status || 'all').toLowerCase();
      const result = await pool.query(`
        SELECT ${recordProjection}, count(*) OVER()::integer AS filtered_total
        FROM legacy_record r
        LEFT JOIN legacy_record_comment c ON c.record_id = r.id
        WHERE r.domain_key = $1
          AND r.feature_key = $2
          AND ($3 = '' OR r.title ILIKE '%' || $3 || '%' OR r.owner ILIKE '%' || $3 || '%' OR r.id ILIKE '%' || $3 || '%')
          AND ($4 = 'all' OR r.status = $4)
        GROUP BY r.id
        ORDER BY r.updated_at DESC, r.id
        LIMIT $5 OFFSET $6
      `, [domain, feature, query, status, pageSize, (page - 1) * pageSize]);

      return {
        items: result.rows.map(mapRecordRow),
        total: result.rows.length ? result.rows[0].filtered_total : 0,
        page,
        pageSize
      };
    },

    async getComplexityModel(domain, feature) {
      const result = await pool.query(
        'SELECT payload FROM complexity_model WHERE domain_key = $1 AND feature_key = $2',
        [domain, feature]
      );
      return result.rows.length ? result.rows[0].payload : null;
    },

    async getRecord(domain, feature, id) {
      return selectRecord(pool, domain, feature, id);
    },

    async createRecord(domain, feature, payload) {
      const id = `${domain.toUpperCase()}-${feature.toUpperCase()}-${Date.now()}`;
      const record = cleanRecordPayload(domain, feature, payload, id);
      const actor = actorFromPayload(payload);

      return withTransaction(pool, async function insertRecord(client) {
        await client.query("SELECT set_config('app.actor', $1, true)", [actor]);
        await client.query(`
          INSERT INTO legacy_record (
            id, domain_key, feature_key, title, owner, status, amount, currency,
            region, priority, legacy_code, source_system, extra_data, updated_at
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8,
            $9, $10, $11, $12, $13::jsonb, $14
          )
        `, [
          record.id, domain, feature, record.title, record.owner, record.status,
          record.amount, record.currency, record.region, record.priority,
          record.legacyCode, record.sourceSystem, JSON.stringify(record.extraData), record.updatedAt
        ]);
        await replaceComments(client, id, record.comments);
        return selectRecord(client, domain, feature, id);
      });
    },

    async updateRecord(domain, feature, id, payload) {
      return withTransaction(pool, async function updateRecordTransaction(client) {
        const current = await selectRecord(client, domain, feature, id);
        if (!current) {
          return null;
        }

        const merged = Object.assign({}, current, payload || {}, { id, domain, feature });
        const record = cleanRecordPayload(domain, feature, merged, id);
        await client.query("SELECT set_config('app.actor', $1, true)", [actorFromPayload(payload)]);
        await client.query(`
          UPDATE legacy_record SET
            title = $4,
            owner = $5,
            status = $6,
            amount = $7,
            currency = $8,
            region = $9,
            priority = $10,
            legacy_code = $11,
            source_system = $12,
            extra_data = $13::jsonb
          WHERE domain_key = $1 AND feature_key = $2 AND id = $3
        `, [
          domain, feature, id, record.title, record.owner, record.status,
          record.amount, record.currency, record.region, record.priority,
          record.legacyCode, record.sourceSystem, JSON.stringify(record.extraData)
        ]);
        if (payload && Object.prototype.hasOwnProperty.call(payload, 'comments')) {
          await replaceComments(client, id, record.comments);
        }
        return selectRecord(client, domain, feature, id);
      });
    },

    async approveRecord(domain, feature, id, payload) {
      return withTransaction(pool, async function approveRecordTransaction(client) {
        const result = await client.query(
          'SELECT id FROM approve_legacy_record($1, $2)',
          [id, actorFromPayload(payload)]
        );
        if (!result.rows.length) {
          return null;
        }
        return selectRecord(client, domain, feature, id);
      });
    },

    async deleteRecord(domain, feature, id, payload) {
      return withTransaction(pool, async function deleteRecordTransaction(client) {
        await client.query("SELECT set_config('app.actor', $1, true)", [actorFromPayload(payload)]);
        const result = await client.query(
          'DELETE FROM legacy_record WHERE domain_key = $1 AND feature_key = $2 AND id = $3 RETURNING id',
          [domain, feature, id]
        );
        return result.rowCount > 0;
      });
    },

    async health() {
      const startedAt = Date.now();
      const result = await pool.query('SELECT version() AS version');
      return {
        status: 'up',
        version: result.rows[0].version,
        latencyMs: Date.now() - startedAt
      };
    },

    async close() {
      if (ownsPool) {
        await pool.end();
      }
    }
  };
}

module.exports = {
  createPostgresStore
};
