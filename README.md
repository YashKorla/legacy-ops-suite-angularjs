# LegacyOps Suite AngularJS

LegacyOps Suite is a deliberately large AngularJS v1 application for testing modernization pipelines. It mimics a legacy enterprise back-office SPA with many domains, duplicated patterns, large controllers, `$scope` usage, custom directives, route resolves, REST-style services, and deterministic mock data.

## Quick Start

```powershell
npm install
npm run generate
Copy-Item .env.example .env
npm run db:setup
npm run verify:db
npm run serve
```

Open the app at:

```text
http://127.0.0.1:4200
```

Use `modernizer` / `password` on the login screen. Seeded `audit.user` and `admin` accounts use the same password.

For a database-free run:

```powershell
npm run verify
npm run serve:fixture
```

## Purpose

This project is intentionally not modern Angular. It is built around AngularJS `1.8.3` and includes patterns commonly found in legacy applications so modernization tooling can exercise parsing, dependency analysis, routing extraction, template migration, and service/controller refactoring paths.

## Important Notes

- Generated source is committed as normal source code after running `npm run generate`.
- `node_modules`, `dist`, and `coverage` are not counted as application lines.
- PostgreSQL is the normal V3 runtime; explicit fixture mode remains available for fast tests and outage scenarios.
- Database migrations and seed imports are deterministic and checked into source control.
- AngularJS is end-of-life, so dependency deprecation and audit warnings are expected for this type of sample.

## Complexity Pack V2

The generated app includes ten UI variants, richer mock API models, `$resource` adapters, providers, decorators, generated UI-Router states, and feature-level complexity metadata. See `docs/COMPLEXITY_MATRIX.md` for the matrix.

## Database Pack V3

V3 adds PostgreSQL 18, Docker Compose, normalized records and security tables, JSONB complexity models, role permissions, migrations, views, transaction helpers, an approval function, and trigger-based audit history. See `docs/DATABASE_V3.md` for setup and operations.
