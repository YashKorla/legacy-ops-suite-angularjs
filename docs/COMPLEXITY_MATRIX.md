# Complexity Pack V2 Matrix

LegacyOps Suite V2 adds deterministic variation across generated AngularJS features. The goal is to exercise modernization tools against different UI structures, AngularJS registration styles, data shapes, and routing patterns.

## UI Variants

Every generated feature receives one `uiVariant`:

- `data-grid-drawer`
- `multi-step-wizard`
- `kanban-workflow`
- `tree-detail`
- `audit-timeline`
- `report-builder`
- `permission-matrix`
- `calendar-scheduler`
- `import-preview`
- `modal-approval`

The workbench route loads each feature's generated template through `ng-include`, so these variants are visible through normal app navigation.

## AngularJS Pattern Coverage

Generated features include:

- controllers, factories, directives, filters, providers, constants, values, config blocks, and run blocks
- `$http` access through `ApiClient`
- `$resource` adapters for selected service styles
- `$provide.decorator` service decoration
- generated UI-Router states with route metadata
- `$rootScope` publish/broadcast event chains
- directive isolate scope, transclusion, compile/link functions, and jQuery-style DOM hooks
- UI Bootstrap modal flows for modal-enabled features

## Mock API Variation

The mock API includes records plus one complexity model per feature:

- tree nodes
- calendar events
- report definitions
- import batches
- audit trails
- workflow lanes
- permission matrices
- wizard steps
- grid column metadata

API simulation query params:

```text
?latency=500
?fail=1
```

## Registry Metadata

Each generated feature includes:

- `uiVariant`
- `serviceStyle`
- `routeDepth`
- `usesModal`
- `usesResource`
- `complexityScore`

Run the report with:

```powershell
npm run complexity-report
```
