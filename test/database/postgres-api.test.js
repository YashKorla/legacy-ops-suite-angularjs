const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const { createApp } = require('../../server/mock-api');

let app;
let server;
let baseUrl;

async function request(path, options) {
  const response = await fetch(`${baseUrl}${path}`, options);
  const body = response.status === 204 ? null : await response.json();
  return { response, body };
}

before(async function startDatabaseApi() {
  app = await createApp({ persistenceMode: 'postgres' });
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', resolve);
  });
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async function stopDatabaseApi() {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  if (app) {
    await app.locals.store.close();
  }
});

test('reports PostgreSQL health and seeded registry counts', async function () {
  const health = await request('/api/health');
  assert.equal(health.response.status, 200);
  assert.equal(health.body.persistenceMode, 'postgres');
  assert.equal(health.body.database.status, 'up');
  assert.match(health.body.database.version, /PostgreSQL 18/);

  const registry = await request('/api/legacy/registry');
  assert.equal(registry.body.metrics.domainCount, 12);
  assert.equal(registry.body.metrics.featureCount, 216);
  assert.equal(registry.body.metrics.uiVariantCount, 10);
});

test('validates database-backed credentials', async function () {
  const valid = await request('/api/auth/login', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ username: 'modernizer', password: 'password' })
  });
  assert.equal(valid.response.status, 200);
  assert.equal(valid.body.user.role, 'manager');

  const invalid = await request('/api/auth/login', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ username: 'modernizer', password: 'wrong' })
  });
  assert.equal(invalid.response.status, 401);
  assert.equal(invalid.body.code, 'INVALID_CREDENTIALS');
});

test('returns filtered records and JSONB complexity models', async function () {
  const list = await request('/api/crm/account-profile?status=open&pageSize=5');
  assert.equal(list.response.status, 200);
  assert.equal(list.body.pageSize, 5);
  assert.ok(list.body.total > 0);
  assert.ok(list.body.items.every((item) => item.status === 'open'));

  const complexity = await request('/api/crm/account-profile/complexity');
  assert.equal(complexity.response.status, 200);
  assert.equal(complexity.body.metadata.uiVariant, 'data-grid-drawer');
  assert.ok(complexity.body.treeNodes.length > 0);
});

test('persists CRUD operations and database-triggered audit events', async function () {
  const created = await request('/api/crm/account-profile', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      title: 'V3 Integration Record',
      owner: 'Database Test',
      status: 'draft',
      amount: 731.25,
      currency: 'USD',
      region: 'Test',
      priority: 'High',
      comments: ['Created by database integration test.'],
      actor: 'integration-test'
    })
  });
  assert.equal(created.response.status, 201);
  const id = created.body.id;

  const updated = await request(`/api/crm/account-profile/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ title: 'V3 Updated Integration Record', actor: 'integration-test' })
  });
  assert.equal(updated.response.status, 200);
  assert.equal(updated.body.title, 'V3 Updated Integration Record');

  const approved = await request(`/api/crm/account-profile/${encodeURIComponent(id)}/approve`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ actor: 'integration-test' })
  });
  assert.equal(approved.body.status, 'approved');

  const auditBeforeDelete = await app.locals.store.pool.query(
    'SELECT action, actor FROM audit_event WHERE record_id = $1 ORDER BY audit_id',
    [id]
  );
  assert.deepEqual(auditBeforeDelete.rows.map((row) => row.action), ['insert', 'update', 'approve']);
  assert.ok(auditBeforeDelete.rows.every((row) => row.actor === 'integration-test'));

  const deleted = await request(`/api/crm/account-profile/${encodeURIComponent(id)}`, {
    method: 'DELETE'
  });
  assert.equal(deleted.response.status, 204);

  const afterDelete = await request(`/api/crm/account-profile/${encodeURIComponent(id)}`);
  assert.equal(afterDelete.response.status, 404);
});
