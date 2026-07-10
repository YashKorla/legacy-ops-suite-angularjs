const fs = require('fs');
const path = require('path');
const express = require('express');

const rootDir = path.resolve(__dirname, '..');
const fixturesPath = path.join(__dirname, 'fixtures', 'legacy-data.json');
const app = express();

function parsePort() {
  const argIndex = process.argv.indexOf('--port');
  if (argIndex >= 0 && process.argv[argIndex + 1]) {
    return Number(process.argv[argIndex + 1]);
  }
  return Number(process.env.PORT || 4200);
}

function loadFixtures() {
  if (!fs.existsSync(fixturesPath)) {
    return {
      registry: { domains: [], metrics: { domainCount: 0, featureCount: 0 } },
      records: {},
      dashboard: {
        metrics: [],
        recentActivity: []
      }
    };
  }

  return JSON.parse(fs.readFileSync(fixturesPath, 'utf8'));
}

const fixtures = loadFixtures();

app.use(express.json({ limit: '5mb' }));
app.use(function addLegacyHeaders(req, res, next) {
  res.setHeader('X-Legacy-Server', 'LegacyOps-Mock');
  next();
});
app.use('/api', function simulateLegacyNetwork(req, res, next) {
  const latency = Math.max(0, Math.min(Number(req.query.latency || 0), 5000));

  if (req.query.fail === '1') {
    res.status(503).json({
      message: 'Simulated legacy integration failure.',
      code: 'LEGACY_SIMULATED_FAILURE',
      path: req.path
    });
    return;
  }

  if (latency > 0) {
    setTimeout(next, latency);
    return;
  }

  next();
});

app.post('/api/auth/login', function login(req, res) {
  const username = req.body && req.body.username ? String(req.body.username) : 'modernizer';

  res.json({
    token: `mock-token-${Date.now()}`,
    user: {
      id: 'USR-1001',
      username,
      displayName: username.replace(/[._-]/g, ' ').replace(/\b\w/g, (value) => value.toUpperCase()),
      role: username.toLowerCase().indexOf('audit') >= 0 ? 'auditor' : 'manager'
    }
  });
});

app.get('/api/legacy/registry', function registry(req, res) {
  res.json(fixtures.registry);
});

app.get('/api/legacy/dashboard', function dashboard(req, res) {
  res.json(fixtures.dashboard);
});

app.get('/api/:domain/:feature', function listRecords(req, res) {
  const key = `${req.params.domain}:${req.params.feature}`;
  const q = String(req.query.q || '').toLowerCase();
  const status = String(req.query.status || 'all').toLowerCase();
  const page = Number(req.query.page || 1);
  const pageSize = Number(req.query.pageSize || 15);
  let rows = fixtures.records[key] || [];

  if (q) {
    rows = rows.filter((row) => {
      return row.title.toLowerCase().indexOf(q) >= 0 ||
        row.owner.toLowerCase().indexOf(q) >= 0 ||
        row.id.toLowerCase().indexOf(q) >= 0;
    });
  }

  if (status !== 'all') {
    rows = rows.filter((row) => row.status === status);
  }

  const start = (page - 1) * pageSize;
  res.json({
    items: rows.slice(start, start + pageSize),
    total: rows.length,
    page,
    pageSize
  });
});

app.get('/api/:domain/:feature/complexity', function getComplexityModel(req, res) {
  const key = `${req.params.domain}:${req.params.feature}`;
  const model = fixtures.complexityModels && fixtures.complexityModels[key];

  if (!model) {
    res.status(404).json({ message: 'Complexity model not found.' });
    return;
  }

  res.json(model);
});

app.get('/api/:domain/:feature/:id', function getRecord(req, res) {
  const key = `${req.params.domain}:${req.params.feature}`;
  const row = (fixtures.records[key] || []).find((item) => item.id === req.params.id);

  if (!row) {
    res.status(404).json({ message: 'Record not found.' });
    return;
  }

  res.json(row);
});

app.post('/api/:domain/:feature/:id/approve', function approveRecord(req, res) {
  const key = `${req.params.domain}:${req.params.feature}`;
  const row = (fixtures.records[key] || []).find((item) => item.id === req.params.id);

  if (!row) {
    res.status(404).json({ message: 'Record not found.' });
    return;
  }

  row.status = 'approved';
  row.updatedAt = new Date().toISOString();
  res.json(row);
});

app.post('/api/:domain/:feature', function createRecord(req, res) {
  const key = `${req.params.domain}:${req.params.feature}`;
  fixtures.records[key] = fixtures.records[key] || [];
  const row = Object.assign({}, req.body || {}, {
    id: `${req.params.domain.toUpperCase()}-${req.params.feature.toUpperCase()}-${fixtures.records[key].length + 1000}`,
    updatedAt: new Date().toISOString()
  });
  fixtures.records[key].unshift(row);
  res.status(201).json(row);
});

app.put('/api/:domain/:feature/:id', function updateRecord(req, res) {
  const key = `${req.params.domain}:${req.params.feature}`;
  const rows = fixtures.records[key] || [];
  const index = rows.findIndex((item) => item.id === req.params.id);

  if (index < 0) {
    res.status(404).json({ message: 'Record not found.' });
    return;
  }

  rows[index] = Object.assign({}, rows[index], req.body || {}, {
    updatedAt: new Date().toISOString()
  });
  res.json(rows[index]);
});

app.delete('/api/:domain/:feature/:id', function deleteRecord(req, res) {
  const key = `${req.params.domain}:${req.params.feature}`;
  const rows = fixtures.records[key] || [];
  const index = rows.findIndex((item) => item.id === req.params.id);

  if (index >= 0) {
    rows.splice(index, 1);
  }

  res.status(204).end();
});

app.use('/node_modules', express.static(path.join(rootDir, 'node_modules')));
app.use('/dist', express.static(path.join(rootDir, 'dist')));
app.use('/src', express.static(path.join(rootDir, 'src')));
app.get('*', function index(req, res) {
  res.sendFile(path.join(rootDir, 'src', 'index.html'));
});

if (require.main === module) {
  const port = parsePort();
  app.listen(port, '127.0.0.1', function started() {
    console.log(`LegacyOps mock server listening at http://127.0.0.1:${port}`);
  });
}

module.exports = app;
