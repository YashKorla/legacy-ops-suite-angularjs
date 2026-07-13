const fs = require('fs');
const http = require('http');
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright-core');

const rootDir = path.resolve(__dirname, '..', '..');
const port = 4317;
const baseUrl = `http://127.0.0.1:${port}`;

const chromePaths = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser'
].filter(Boolean);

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

    const variantChecks = [
      ['crm', 'account-profile', '.variant-data-grid-drawer .legacy-detail-drawer'],
      ['crm', 'case-management', '.variant-multi-step-wizard .legacy-wizard-panel'],
      ['crm', 'contact-center', '.variant-kanban-workflow .legacy-kanban-board'],
      ['crm', 'campaign-review', '.variant-tree-detail .legacy-tree-layout'],
      ['crm', 'territory-planning', '.variant-report-builder .legacy-report-builder'],
      ['crm', 'service-calendar', '.variant-modal-approval .legacy-open-modal']
    ];

    for (const [domain, feature, selector] of variantChecks) {
      await page.evaluate(([nextDomain, nextFeature]) => {
        window.location.hash = `!/workbench/${nextDomain}/${nextFeature}`;
      }, [domain, feature]);
      await page.waitForFunction(([nextDomain, nextFeature]) => {
        return window.location.hash.indexOf(`/workbench/${nextDomain}/${nextFeature}`) >= 0;
      }, [domain, feature], { timeout: 10000 });
      await page.waitForSelector('.workbench-title', { timeout: 10000 });
      await page.waitForSelector(selector, { timeout: 10000 });
    }

    await page.click('.variant-modal-approval .legacy-open-modal');
    await page.waitForSelector('.modal-title', { timeout: 10000 });
    await page.click('.modal-footer .btn-default');

    if (process.env.PERSISTENCE_MODE === 'postgres') {
      const healthResponse = await page.request.get(`${baseUrl}/api/health`);
      const health = await healthResponse.json();
      if (health.persistenceMode !== 'postgres' || health.database.status !== 'up') {
        throw new Error('Database-backed E2E health check failed.');
      }

      const createResponse = await page.request.post(`${baseUrl}/api/crm/account-profile`, {
        data: {
          title: 'Database E2E Persistence Record',
          owner: 'E2E Modernizer',
          status: 'draft',
          amount: 2500,
          currency: 'USD',
          region: 'Test',
          priority: 'High',
          actor: 'e2e-test'
        }
      });
      if (createResponse.status() !== 201) {
        throw new Error(`Database-backed E2E create failed with ${createResponse.status()}.`);
      }
      const created = await createResponse.json();
      const persistedResponse = await page.request.get(
        `${baseUrl}/api/crm/account-profile/${encodeURIComponent(created.id)}`
      );
      const persisted = await persistedResponse.json();
      if (persisted.title !== 'Database E2E Persistence Record') {
        throw new Error('Database-backed E2E record did not persist.');
      }
      await page.request.delete(
        `${baseUrl}/api/crm/account-profile/${encodeURIComponent(created.id)}`
      );
    }

    const title = await page.textContent('.workbench-title');
    await browser.close();

    console.log(`Smoke test passed with V2 variants: ${title.trim()}`);
  } finally {
    server.kill();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
