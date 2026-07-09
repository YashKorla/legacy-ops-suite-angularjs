const { series } = require('gulp');
const { spawnSync } = require('child_process');

function run(command, args) {
  const result = spawnSync(command, args, {
    stdio: 'inherit',
    shell: process.platform === 'win32'
  });

  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} failed with exit code ${result.status}`);
  }
}

function generate(done) {
  run('node', ['scripts/generate-legacy-app.js']);
  done();
}

function build(done) {
  run('node', ['scripts/build.js']);
  done();
}

exports.generate = generate;
exports.build = build;
exports.default = series(generate, build);
