const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const appDir = path.join(srcDir, 'app');
const sourceExtensions = new Set(['.js', '.html', '.css', '.scss', '.json']);

function walk(dir, output = []) {
  if (!fs.existsSync(dir)) {
    return output;
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, output);
    } else if (sourceExtensions.has(path.extname(fullPath))) {
      output.push(fullPath);
    }
  }

  return output;
}

function lineCount(file) {
  const text = fs.readFileSync(file, 'utf8');
  if (!text) {
    return 0;
  }
  return text.split(/\r?\n/).length;
}

const files = walk(srcDir);
const jsFiles = files.filter((file) => path.extname(file) === '.js' && file.startsWith(appDir));
const totalLines = files.reduce((sum, file) => sum + lineCount(file), 0);
const jsLines = jsFiles.reduce((sum, file) => sum + lineCount(file), 0);

console.log(`Source files counted: ${files.length}`);
console.log(`Total source lines under src: ${totalLines}`);
console.log(`JavaScript app lines under src/app: ${jsLines}`);

if (jsLines < 75000) {
  console.error('Line-count requirement failed: expected at least 75,000 JavaScript app lines under src/app.');
  process.exit(1);
}

console.log('Line-count requirement passed.');
