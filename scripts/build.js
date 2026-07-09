const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const vendorFiles = [
  'node_modules/jquery/dist/jquery.js',
  'node_modules/angular/angular.js',
  'node_modules/angular-animate/angular-animate.js',
  'node_modules/angular-aria/angular-aria.js',
  'node_modules/angular-cookies/angular-cookies.js',
  'node_modules/angular-messages/angular-messages.js',
  'node_modules/angular-resource/angular-resource.js',
  'node_modules/angular-sanitize/angular-sanitize.js',
  'node_modules/@uirouter/angularjs/release/angular-ui-router.js',
  'node_modules/angular-ui-bootstrap/dist/ui-bootstrap-tpls.js',
  'node_modules/lodash/lodash.js',
  'node_modules/moment/moment.js'
];

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function walk(dir, predicate, output = []) {
  if (!fs.existsSync(dir)) {
    return output;
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, predicate, output);
    } else if (predicate(fullPath)) {
      output.push(fullPath);
    }
  }
  return output;
}

function readProjectFile(relativePath) {
  const absolutePath = path.join(rootDir, relativePath);
  if (!fs.existsSync(absolutePath)) {
    throw new Error(`Missing build input: ${relativePath}`);
  }
  return fs.readFileSync(absolutePath, 'utf8');
}

function writeVendorBundle() {
  const bundle = vendorFiles.map((file) => {
    return `\n/* ${file} */\n` + readProjectFile(file);
  }).join('\n');
  fs.writeFileSync(path.join(distDir, 'vendor.js'), bundle);
}

function templateKey(file) {
  return path.relative(rootDir, file).replace(/\\/g, '/');
}

function jsString(value) {
  return JSON.stringify(value);
}

function writeTemplateBundle() {
  const htmlFiles = walk(path.join(rootDir, 'src', 'app'), (file) => file.endsWith('.html')).sort();
  const puts = htmlFiles.map((file) => {
    return `    $templateCache.put(${jsString(templateKey(file))}, ${jsString(fs.readFileSync(file, 'utf8'))});`;
  }).join('\n');

  const source = [
    '(function loadLegacyTemplates(angular) {',
    "  'use strict';",
    "  angular.module('legacyOps.templates', []).run(['$templateCache', function primeTemplateCache($templateCache) {",
    puts,
    '  }]);',
    '})(window.angular);',
    ''
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'templates.js'), source);
}

function orderedAppFiles() {
  const appDir = path.join(rootDir, 'src', 'app');
  const allFiles = walk(appDir, (file) => file.endsWith('.js')).sort();
  const priority = [
    path.join(appDir, 'app.module.js'),
    path.join(appDir, 'app.config.js'),
    path.join(appDir, 'app.run.js')
  ];

  const prioritySet = new Set(priority);
  return priority.concat(allFiles.filter((file) => !prioritySet.has(file)));
}

function writeAppBundle() {
  const bundle = orderedAppFiles().map((file) => {
    return `\n/* ${path.relative(rootDir, file).replace(/\\/g, '/')} */\n` + fs.readFileSync(file, 'utf8');
  }).join('\n');
  fs.writeFileSync(path.join(distDir, 'app.js'), bundle);
}

ensureDir(distDir);
writeVendorBundle();
writeTemplateBundle();
writeAppBundle();

console.log('Build complete: dist/vendor.js, dist/templates.js, dist/app.js');
