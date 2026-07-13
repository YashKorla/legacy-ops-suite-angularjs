const path = require('path');
const express = require('express');
const config = require('./config');
const { createStore } = require('./data/store-factory');

const rootDir = path.resolve(__dirname, '..');

function parsePort() {
  const argIndex = process.argv.indexOf('--port');
  if (argIndex >= 0 && process.argv[argIndex + 1]) {
    return Number(process.argv[argIndex + 1]);
  }
  return Number(process.env.PORT || 4200);
}

function asyncRoute(handler) {
  return function handleAsyncRoute(req, res, next) {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

function databaseError(error) {
  if (error.statusCode) {
    return error;
  }
  if (error.code === '23505') {
    error.statusCode = 409;
    error.publicCode = 'DUPLICATE_RECORD';
    error.message = 'A record with the same unique value already exists.';
  } else if (error.code === '23503' || error.code === '23514' || error.code === '22P02') {
    error.statusCode = 400;
    error.publicCode = 'DATABASE_CONSTRAINT_FAILURE';
    error.message = 'The record does not satisfy the legacy database constraints.';
  }
  return error;
}

async function createApp(options) {
  const settings = options || {};
  const store = settings.store || createStore({ mode: settings.persistenceMode || config.persistenceMode });
  await store.initialize();

  const app = express();
  app.locals.store = store;
  app.use(express.json({ limit: '5mb' }));
  app.use(function addLegacyHeaders(req, res, next) {
    res.setHeader('X-Legacy-Server', 'LegacyOps-V3');
    res.setHeader('X-Persistence-Mode', store.mode);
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

  app.get('/api/health', asyncRoute(async function health(req, res) {
    const database = await store.health();
    res.json({
      status: 'ok',
      service: 'legacyops-api',
      persistenceMode: store.mode,
      database
    });
  }));

  app.post('/api/auth/login', asyncRoute(async function login(req, res) {
    const user = await store.authenticate(
      req.body && req.body.username,
      req.body && req.body.password
    );
    res.json({
      token: `mock-token-${Date.now()}`,
      user
    });
  }));

  app.get('/api/legacy/registry', asyncRoute(async function registry(req, res) {
    res.json(await store.getRegistry());
  }));

  app.get('/api/legacy/dashboard', asyncRoute(async function dashboard(req, res) {
    res.json(await store.getDashboard());
  }));

  app.get('/api/:domain/:feature', asyncRoute(async function listRecords(req, res) {
    res.json(await store.listRecords(req.params.domain, req.params.feature, req.query));
  }));

  app.get('/api/:domain/:feature/complexity', asyncRoute(async function getComplexityModel(req, res) {
    const model = await store.getComplexityModel(req.params.domain, req.params.feature);
    if (!model) {
      res.status(404).json({ message: 'Complexity model not found.', code: 'COMPLEXITY_MODEL_NOT_FOUND' });
      return;
    }
    res.json(model);
  }));

  app.get('/api/:domain/:feature/:id', asyncRoute(async function getRecord(req, res) {
    const row = await store.getRecord(req.params.domain, req.params.feature, req.params.id);
    if (!row) {
      res.status(404).json({ message: 'Record not found.', code: 'RECORD_NOT_FOUND' });
      return;
    }
    res.json(row);
  }));

  app.post('/api/:domain/:feature/:id/approve', asyncRoute(async function approveRecord(req, res) {
    const row = await store.approveRecord(
      req.params.domain,
      req.params.feature,
      req.params.id,
      req.body || {}
    );
    if (!row) {
      res.status(404).json({ message: 'Record not found.', code: 'RECORD_NOT_FOUND' });
      return;
    }
    res.json(row);
  }));

  app.post('/api/:domain/:feature', asyncRoute(async function createRecord(req, res) {
    const row = await store.createRecord(req.params.domain, req.params.feature, req.body || {});
    res.status(201).json(row);
  }));

  app.put('/api/:domain/:feature/:id', asyncRoute(async function updateRecord(req, res) {
    const row = await store.updateRecord(
      req.params.domain,
      req.params.feature,
      req.params.id,
      req.body || {}
    );
    if (!row) {
      res.status(404).json({ message: 'Record not found.', code: 'RECORD_NOT_FOUND' });
      return;
    }
    res.json(row);
  }));

  app.delete('/api/:domain/:feature/:id', asyncRoute(async function deleteRecord(req, res) {
    await store.deleteRecord(req.params.domain, req.params.feature, req.params.id, req.body || {});
    res.status(204).end();
  }));

  app.use('/node_modules', express.static(path.join(rootDir, 'node_modules')));
  app.use('/dist', express.static(path.join(rootDir, 'dist')));
  app.use('/src', express.static(path.join(rootDir, 'src')));
  app.get('*', function index(req, res) {
    res.sendFile(path.join(rootDir, 'src', 'index.html'));
  });

  app.use(function handleError(error, req, res, next) {
    const normalized = databaseError(error);
    const statusCode = normalized.statusCode || 500;
    if (statusCode >= 500) {
      console.error(normalized);
    }
    res.status(statusCode).json({
      message: statusCode >= 500 ? 'Unexpected server error.' : normalized.message,
      code: normalized.publicCode || normalized.code || 'UNEXPECTED_SERVER_ERROR'
    });
  });

  return app;
}

async function startServer() {
  const app = await createApp();
  const port = parsePort();
  const server = app.listen(port, '127.0.0.1', function started() {
    console.log(`LegacyOps ${app.locals.store.mode} server listening at http://127.0.0.1:${port}`);
  });
  let closing = false;

  async function close() {
    if (closing) {
      return;
    }
    closing = true;
    server.close(async function closeStore() {
      await app.locals.store.close();
      process.exit(0);
    });
  }

  process.on('SIGINT', close);
  process.on('SIGTERM', close);
  return { app, server, close };
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error(`LegacyOps server failed to start: ${error.message}`);
    process.exit(1);
  });
}

module.exports = {
  createApp,
  startServer
};
