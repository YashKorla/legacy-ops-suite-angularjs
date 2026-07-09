const fs = require('fs');
const http = require('http');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright-core');

const rootDir = path.resolve(__dirname, '..', '..');
const port = 4317;
const baseUrl = `http://127.0.0.1:${port}`;

const chromePaths = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
];

function waitForServer() {
  return new Promise((resolve, reject) => {
    const deadline = Date.now() + 15000;

    function attempt() {
      const req = http.get(baseUrl, (res) => {
        res.resume();
        resolve();
      });

      req.on('error', () => {
        if (Date.now() > deadline) {
          reject(new Error('Timed out waiting for mock server.'));
          return;
        }
        setTimeout(attempt, 250);
      });
    }

    attempt();
  });
}

async function main() {
  const executablePath = chromePaths.find((candidate) => fs.existsSync(candidate));
  if (!executablePath) {
    throw new Error('Chrome or Edge executable not found.');
  }

  const server = spawn(process.execPath, ['server/mock-api.js', '--port', String(port)], {
    cwd: rootDir,
    stdio: ['ignore', 'pipe', 'pipe']
  });

  server.stdout.on('data', (chunk) => process.stdout.write(chunk));
  server.stderr.on('data', (chunk) => process.stderr.write(chunk));

  try {
    await waitForServer();

    const browser = await chromium.launch({
      executablePath,
      headless: true
    });
    const page = await browser.newPage();

    await page.goto(`${baseUrl}/#/login`, { waitUntil: 'networkidle' });
    await page.fill('input[name="username"]', 'modernizer');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
    await page.waitForSelector('.dashboard-title', { timeout: 10000 });
    await page.click('.legacy-nav-section a');
    await page.waitForSelector('.workbench-title', { timeout: 10000 });
    await page.waitForSelector('.legacy-grid tbody tr', { timeout: 10000 });

    const title = await page.textContent('.workbench-title');
    await browser.close();

    console.log(`Smoke test passed: ${title.trim()}`);
  } finally {
    server.kill();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
