# Database Pack V3

LegacyOps V3 uses PostgreSQL 18 as its normal persistence layer. The AngularJS client continues to call the same Express endpoints, while the server selects either PostgreSQL or deterministic fixture storage through `PERSISTENCE_MODE`.

## Local Setup

Prerequisites:

- WSL 2
- Docker Desktop using the `desktop-linux` context
- Node.js 24 and npm 11

Initialize the environment:

```powershell
Copy-Item .env.example .env
npm install
npm run generate
npm run db:setup
npm run verify:db
npm run serve
```

Open `http://127.0.0.1:4200` and sign in with `modernizer` / `password`.

## Persistence Modes

PostgreSQL mode is the default:

```text
PERSISTENCE_MODE=postgres
DATABASE_URL=postgresql://legacyops_app:legacyops_dev@127.0.0.1:5432/legacyops
```

Fixture mode is explicit and does not require Docker:

```powershell
npm run serve:fixture
```

PostgreSQL startup errors terminate the server with a non-zero exit code. The application never silently switches persistence modes.

## Database Model

Relational tables cover domains, features, records, comments, users, roles, permissions, and audit events. Each generated feature has one `complexity_model` row whose variant-specific model is stored in indexed JSONB.

The initial migration also provides:

- trigram indexes for title and owner searches
- a GIN index for JSONB containment queries
- foreign keys and data validation constraints
- `v_feature_record_summary`
- `v_effective_user_permission`
- automatic updated timestamps
- trigger-generated record audit events
- `approve_legacy_record(record_id, actor)`

The seed import is transactional and idempotent. It loads 12 domains, 216 features, 5,184 records, 216 complexity models, and three test users. Seed operations disable auditing so the audit table represents runtime mutations rather than setup noise.

## Commands

```text
npm run db:up          Start PostgreSQL
npm run db:down        Stop PostgreSQL and retain data
npm run db:wait        Wait for database readiness
npm run db:migrate     Apply pending checksum-verified migrations
npm run db:rollback    Roll back the latest migration
npm run db:seed        Import deterministic generated data
npm run db:setup       Start, wait, migrate, and seed
npm run db:status      Show container health
npm run db:shell       Open psql inside the container
npm run db:report      Validate and report database counts
npm run test:db        Run live PostgreSQL API integration tests
npm run e2e:db         Run the AngularJS smoke suite with PostgreSQL
npm run verify:db      Run complete database setup and validation
```

Resetting deletes the named Docker volume and all local database data. It is guarded deliberately:

```powershell
npx cross-env ALLOW_DB_RESET=true npm run db:reset
```

## Configuration

`.env.example` documents every supported value. Keep `.env` untracked. Do not place production credentials in Compose files, committed environment files, browser code, or generated AngularJS modules.

Use `DB_SSL=true` only when the target PostgreSQL service requires TLS. Pool size, idle timeout, connection timeout, and application name are configurable independently.
