# LegacyOps Suite Requirements

## Installed Tooling

Required:

- Node.js LTS 24.x
- npm 11.x
- Git for Windows
- Google Chrome or Microsoft Edge
- PowerShell 5.1 or later

Verified local versions:

- Node.js `v24.18.0`
- npm `11.16.0`
- Git `2.55.0.windows.2`

Optional:

- VS Code for editing
- Docker Desktop only if a future pipeline requires a real database

## Project Technologies

Frontend runtime:

- AngularJS `1.8.3`
- UI-Router for AngularJS
- AngularJS Resource, Cookies, Messages, Sanitize, Animate, and Aria modules
- Bootstrap 3 and Angular UI Bootstrap
- jQuery, Lodash, and Moment

Development and validation:

- npm scripts
- Gulp 4 compatibility wrapper
- Express mock API server
- Karma and Jasmine unit testing
- Playwright Core smoke testing against installed Chrome
- Custom source line-count validator

## Acceptance Criteria

- `npm install` completes.
- `npm run generate` creates the large legacy source tree and mock fixtures.
- `npm run build` creates `dist/vendor.js`, `dist/templates.js`, and `dist/app.js`.
- `npm test` runs AngularJS unit tests in headless Chrome.
- `npm run e2e` validates login, dashboard, navigation, and workbench load.
- `npm run loc` reports at least 75,000 JavaScript source lines under `src/app`.
- `npm run complexity-report` confirms all V2 UI variants and complexity models are present.

## Database

Database connectivity is intentionally optional. The default implementation uses a local Express API with deterministic JSON fixtures so the project remains portable and easy to run.
