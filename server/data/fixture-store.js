const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { dataError } = require('./errors');

const passwordHash = '$2b$10$S6beYsr3mt9/W3c4CRmyVedv3XU3Q4kQJ9uvjypvhXu41mH3hjme2';
const seededUsers = {
  modernizer: { id: 'USR-1001', displayName: 'Modernizer', role: 'manager' },
  'audit.user': { id: 'USR-1002', displayName: 'Audit User', role: 'auditor' },
  admin: { id: 'USR-1003', displayName: 'Administrator', role: 'admin' }
};

function fixturePath() {
  return path.resolve(__dirname, '..', 'fixtures', 'legacy-data.json');
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function createFixtureStore() {
  const fixtures = JSON.parse(fs.readFileSync(fixturePath(), 'utf8'));

  return {
    mode: 'fixture',

    async initialize() {},

    async authenticate(username, password) {
      const key = String(username || '').toLowerCase();
      const user = seededUsers[key];
      if (!user || !(await bcrypt.compare(String(password || ''), passwordHash))) {
        throw dataError('Invalid username or password.', 401, 'INVALID_CREDENTIALS');
      }
      return Object.assign({ username: key }, user);
    },

    async getRegistry() {
      return clone(fixtures.registry);
    },

    async getDashboard() {
      return clone(fixtures.dashboard);
    },

    async listRecords(domain, feature, options) {
      const key = `${domain}:${feature}`;
      const query = String(options.q || '').toLowerCase();
      const status = String(options.status || 'all').toLowerCase();
      const page = Math.max(1, Number(options.page || 1));
      const pageSize = Math.max(1, Math.min(100, Number(options.pageSize || 15)));
      let rows = fixtures.records[key] || [];

      if (query) {
        rows = rows.filter((row) => {
          return row.title.toLowerCase().includes(query) ||
            row.owner.toLowerCase().includes(query) ||
            row.id.toLowerCase().includes(query);
        });
      }
      if (status !== 'all') {
        rows = rows.filter((row) => row.status === status);
      }

      const start = (page - 1) * pageSize;
      return {
        items: clone(rows.slice(start, start + pageSize)),
        total: rows.length,
        page,
        pageSize
      };
    },

    async getComplexityModel(domain, feature) {
      return clone(fixtures.complexityModels[`${domain}:${feature}`] || null);
    },

    async getRecord(domain, feature, id) {
      const row = (fixtures.records[`${domain}:${feature}`] || []).find((item) => item.id === id);
      return row ? clone(row) : null;
    },

    async createRecord(domain, feature, payload) {
      const key = `${domain}:${feature}`;
      fixtures.records[key] = fixtures.records[key] || [];
      const row = Object.assign({
        title: 'Untitled legacy record',
        owner: 'Modernizer',
        status: 'draft',
        amount: 0,
        currency: 'USD',
        region: 'Unknown',
        priority: 'Low',
        sourceSystem: 'LEGACYOPS_V3',
        comments: []
      }, payload || {}, {
        id: `${domain.toUpperCase()}-${feature.toUpperCase()}-${Date.now()}`,
        domain,
        feature,
        updatedAt: new Date().toISOString()
      });
      row.legacyCode = row.legacyCode || row.id.replace(/-/g, '_');
      fixtures.records[key].unshift(row);
      return clone(row);
    },

    async updateRecord(domain, feature, id, payload) {
      const rows = fixtures.records[`${domain}:${feature}`] || [];
      const index = rows.findIndex((item) => item.id === id);
      if (index < 0) {
        return null;
      }
      rows[index] = Object.assign({}, rows[index], payload || {}, {
        id,
        domain,
        feature,
        updatedAt: new Date().toISOString()
      });
      return clone(rows[index]);
    },

    async approveRecord(domain, feature, id) {
      return this.updateRecord(domain, feature, id, { status: 'approved' });
    },

    async deleteRecord(domain, feature, id) {
      const rows = fixtures.records[`${domain}:${feature}`] || [];
      const index = rows.findIndex((item) => item.id === id);
      if (index >= 0) {
        rows.splice(index, 1);
      }
      return index >= 0;
    },

    async health() {
      return {
        status: 'not-applicable',
        version: null,
        latencyMs: 0
      };
    },

    async close() {}
  };
}

module.exports = {
  createFixtureStore
};
