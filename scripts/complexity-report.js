const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const fixturesPath = path.join(rootDir, 'server', 'fixtures', 'legacy-data.json');

if (!fs.existsSync(fixturesPath)) {
  console.error('Complexity report failed: run npm run generate first.');
  process.exit(1);
}

const fixtures = JSON.parse(fs.readFileSync(fixturesPath, 'utf8'));
const registry = fixtures.registry || { domains: [] };
const variantCounts = {};
const serviceStyleCounts = {};
const flags = {
  modalFeatures: 0,
  resourceFeatures: 0,
  nestedRouteFeatures: 0
};
let featureCount = 0;
let totalScore = 0;

registry.domains.forEach((domain) => {
  (domain.features || []).forEach((feature) => {
    featureCount += 1;
    totalScore += Number(feature.complexityScore || 0);
    variantCounts[feature.uiVariant] = (variantCounts[feature.uiVariant] || 0) + 1;
    serviceStyleCounts[feature.serviceStyle] = (serviceStyleCounts[feature.serviceStyle] || 0) + 1;
    flags.modalFeatures += feature.usesModal ? 1 : 0;
    flags.resourceFeatures += feature.usesResource ? 1 : 0;
    flags.nestedRouteFeatures += Number(feature.routeDepth || 0) > 1 ? 1 : 0;
  });
});

const complexityModels = fixtures.complexityModels || {};
const modelCount = Object.keys(complexityModels).length;
const requiredVariants = [
  'data-grid-drawer',
  'multi-step-wizard',
  'kanban-workflow',
  'tree-detail',
  'audit-timeline',
  'report-builder',
  'permission-matrix',
  'calendar-scheduler',
  'import-preview',
  'modal-approval'
];

console.log('LegacyOps Complexity Report');
console.log(`Domains: ${registry.metrics ? registry.metrics.domainCount : registry.domains.length}`);
console.log(`Features: ${featureCount}`);
console.log(`Complexity models: ${modelCount}`);
console.log(`Average complexity score: ${featureCount ? Math.round(totalScore / featureCount) : 0}`);
console.log(`Modal features: ${flags.modalFeatures}`);
console.log(`Resource-backed features: ${flags.resourceFeatures}`);
console.log(`Nested route features: ${flags.nestedRouteFeatures}`);
console.log('UI variants:');
Object.keys(variantCounts).sort().forEach((key) => {
  console.log(`  ${key}: ${variantCounts[key]}`);
});
console.log('Service styles:');
Object.keys(serviceStyleCounts).sort().forEach((key) => {
  console.log(`  ${key}: ${serviceStyleCounts[key]}`);
});

const missing = requiredVariants.filter((variant) => !variantCounts[variant]);
if (missing.length) {
  console.error(`Missing required UI variants: ${missing.join(', ')}`);
  process.exit(1);
}

if (modelCount !== featureCount) {
  console.error('Complexity report failed: each generated feature must have one complexity model.');
  process.exit(1);
}

console.log('Complexity report passed.');
