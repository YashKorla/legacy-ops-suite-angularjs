const coreKeys = new Set([
  'id',
  'domain',
  'feature',
  'title',
  'owner',
  'status',
  'amount',
  'currency',
  'region',
  'priority',
  'legacyCode',
  'sourceSystem',
  'updatedAt',
  'comments'
]);

function toIsoString(value) {
  if (!value) {
    return value;
  }
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function extraDataFromRecord(record) {
  return Object.keys(record || {}).reduce(function collectExtraData(result, key) {
    if (!coreKeys.has(key)) {
      result[key] = record[key];
    }
    return result;
  }, {});
}

function mapRecordRow(row) {
  if (!row) {
    return null;
  }

  return Object.assign({}, row.extra_data || {}, {
    id: row.id,
    title: row.title,
    domain: row.domain_key,
    feature: row.feature_key,
    owner: row.owner,
    status: row.status,
    amount: Number(row.amount),
    currency: String(row.currency || '').trim(),
    region: row.region,
    priority: row.priority,
    legacyCode: row.legacy_code,
    sourceSystem: row.source_system,
    updatedAt: toIsoString(row.updated_at),
    comments: Array.isArray(row.comments) ? row.comments : []
  });
}

module.exports = {
  extraDataFromRecord,
  mapRecordRow
};
