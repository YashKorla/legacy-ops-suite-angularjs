const config = require('../config');
const { createFixtureStore } = require('./fixture-store');
const { createPostgresStore } = require('./postgres-store');

function createStore(options) {
  const mode = String((options && options.mode) || config.persistenceMode).toLowerCase();
  if (mode === 'fixture') {
    return createFixtureStore();
  }
  if (mode === 'postgres') {
    return createPostgresStore(options);
  }
  throw new Error(`Unsupported PERSISTENCE_MODE: ${mode}`);
}

module.exports = {
  createStore
};
