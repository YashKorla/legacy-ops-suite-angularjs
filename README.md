# LegacyOps Suite AngularJS

LegacyOps Suite is a deliberately large AngularJS v1 application for testing modernization pipelines. It mimics a legacy enterprise back-office SPA with many domains, duplicated patterns, large controllers, `$scope` usage, custom directives, route resolves, REST-style services, and deterministic mock data.

## Quick Start

```powershell
npm install
npm run generate
npm run build
npm test
npm run e2e
npm run loc
npm run complexity-report
npm run serve
```

Open the app at:

```text
http://127.0.0.1:4200
```

Use any username and password on the mock login screen.

## Purpose

This project is intentionally not modern Angular. It is built around AngularJS `1.8.3` and includes patterns commonly found in legacy applications so modernization tooling can exercise parsing, dependency analysis, routing extraction, template migration, and service/controller refactoring paths.

## Important Notes

- Generated source is committed as normal source code after running `npm run generate`.
- `node_modules`, `dist`, and `coverage` are not counted as application lines.
- The mock API uses local JSON fixtures. No external database is required.
- AngularJS is end-of-life, so dependency deprecation and audit warnings are expected for this type of sample.

## Complexity Pack V2

The generated app includes ten UI variants, richer mock API models, `$resource` adapters, providers, decorators, generated UI-Router states, and feature-level complexity metadata. See `docs/COMPLEXITY_MATRIX.md` for the matrix.
