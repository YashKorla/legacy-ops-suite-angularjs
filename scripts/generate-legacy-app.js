const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const generatedDir = path.join(rootDir, 'src', 'app', 'generated');
const fixturesDir = path.join(rootDir, 'server', 'fixtures');
const fixturesPath = path.join(fixturesDir, 'legacy-data.json');

const domains = [
  { key: 'crm', name: 'Customer Relationship Management', owner: 'Revenue Operations' },
  { key: 'orders', name: 'Order Fulfillment', owner: 'Order Management' },
  { key: 'inventory', name: 'Inventory Control', owner: 'Supply Chain' },
  { key: 'finance', name: 'Finance Operations', owner: 'Corporate Finance' },
  { key: 'hr', name: 'Human Resources', owner: 'People Operations' },
  { key: 'reporting', name: 'Reporting Analytics', owner: 'Business Intelligence' },
  { key: 'workflow', name: 'Workflow Governance', owner: 'Process Office' },
  { key: 'support', name: 'Support Desk', owner: 'Customer Support' },
  { key: 'audit', name: 'Audit Compliance', owner: 'Compliance Office' },
  { key: 'admin', name: 'Administration Console', owner: 'Platform Administration' },
  { key: 'procurement', name: 'Procurement', owner: 'Vendor Management' },
  { key: 'risk', name: 'Risk Management', owner: 'Enterprise Risk' }
];

const featureBlueprints = [
  'account-profile',
  'case-management',
  'contact-center',
  'campaign-review',
  'lead-routing',
  'territory-planning',
  'contract-workbench',
  'risk-scorecard',
  'renewal-pipeline',
  'service-calendar',
  'data-quality',
  'interaction-audit',
  'quote-desk',
  'approval-board',
  'attachment-vault',
  'notification-rules',
  'sla-monitor',
  'exception-queue'
];

const generatedFields = [
  'recordId',
  'externalReference',
  'businessUnit',
  'region',
  'market',
  'priority',
  'status',
  'owner',
  'backupOwner',
  'requestor',
  'amount',
  'currency',
  'effectiveDate',
  'expirationDate',
  'riskTier',
  'approvalLevel',
  'lastTouchedBy',
  'lastTouchedAt',
  'legacyCode',
  'sourceSystem',
  'migrationBatch',
  'qualityScore',
  'exceptionCount',
  'commentCount',
  'attachmentCount',
  'slaClock'
];

const generatedSteps = [
  'intake',
  'triage',
  'enrichment',
  'complianceReview',
  'managerApproval',
  'financeApproval',
  'legalApproval',
  'customerNotification',
  'fulfillment',
  'archive',
  'reopen',
  'escalate'
];

const owners = [
  'Aditi Rao',
  'Brian Keller',
  'Carla Mendoza',
  'Dev Patel',
  'Elena Morris',
  'Farah Khan',
  'George Miller',
  'Hana Sato',
  'Iris Chen',
  'Jonas Weber',
  'Kavya Nair',
  'Liam Smith'
];

const statuses = ['open', 'review', 'approved', 'closed', 'draft', 'pending'];

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeFile(file, source) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, source.replace(/\r\n/g, '\n'), 'utf8');
}

function titleCase(value) {
  return value.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
}

function pascalCase(value) {
  return value.split(/[-_\s]+/).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join('');
}

function camelCase(value) {
  const pascal = pascalCase(value);
  return pascal.charAt(0).toLowerCase() + pascal.slice(1);
}

function legacyCode(domain, feature, index) {
  return `${domain.key.toUpperCase()}_${feature.key.toUpperCase().replace(/-/g, '_')}_${String(index).padStart(3, '0')}`;
}

function json(value) {
  return JSON.stringify(value);
}

function serviceSource(domain, feature) {
  const domainPascal = pascalCase(domain.key);
  const featurePascal = pascalCase(feature.key);
  const serviceName = `${domainPascal}${featurePascal}LegacyService`;
  const eventPrefix = `${domain.key}.${feature.key}`;
  const fieldLines = generatedFields.map((field, index) => {
    return `        { key: ${json(field)}, label: ${json(titleCase(field.replace(/([A-Z])/g, '-$1').toLowerCase()))}, required: ${index % 3 === 0}, locked: ${index % 5 === 0}, weight: ${index + 1} }`;
  }).join(',\n');
  const stepLines = generatedSteps.map((step, index) => {
    return `        { key: ${json(step)}, sequence: ${index + 1}, role: ${json(index % 2 === 0 ? 'manager' : 'analyst')}, slaHours: ${(index + 1) * 4} }`;
  }).join(',\n');

  return `(function define${serviceName}(angular) {
  'use strict';

  angular.module('legacyOps').factory('${serviceName}', [
    '$q',
    '$timeout',
    '$cacheFactory',
    '$filter',
    'ApiClient',
    'EventBus',
    function ${serviceName}($q, $timeout, $cacheFactory, $filter, ApiClient, EventBus) {
      var cache = $cacheFactory.get('${serviceName}Cache') || $cacheFactory('${serviceName}Cache');
      var apiPath = '/${domain.key}/${feature.key}';
      var legacyFieldMap = [
${fieldLines}
      ];
      var workflowSteps = [
${stepLines}
      ];
      var defaults = {
        domain: ${json(domain.key)},
        feature: ${json(feature.key)},
        ownerGroup: ${json(domain.owner)},
        pageSize: 15,
        currency: 'USD',
        retryLimit: 2,
        staleAfterMinutes: 45,
        auditCode: ${json(legacyCode(domain, feature, 1))}
      };

      function clone(value) {
        return angular.copy(value || {});
      }

      function buildQuery(options) {
        var query = angular.extend({}, defaults, options || {});
        query.page = Number(query.page || 1);
        query.pageSize = Number(query.pageSize || defaults.pageSize);
        query.status = query.status || 'all';
        query.q = query.q || '';
        return query;
      }

      function normalizeRecord(record) {
        var normalized = clone(record);
        normalized.domain = normalized.domain || defaults.domain;
        normalized.feature = normalized.feature || defaults.feature;
        normalized.title = normalized.title || normalized.id || 'Untitled legacy record';
        normalized.status = normalized.status || 'open';
        normalized.amount = Number(normalized.amount || 0);
        normalized.currency = normalized.currency || defaults.currency;
        normalized.displayAmount = $filter('currency')(normalized.amount, '$', 2);
        normalized.searchText = [
          normalized.id,
          normalized.title,
          normalized.owner,
          normalized.status,
          normalized.legacyCode
        ].join(' ').toLowerCase();
        normalized.__legacy = {
          service: '${serviceName}',
          ownerGroup: defaults.ownerGroup,
          normalizedAt: new Date().toISOString()
        };
        return normalized;
      }

      function normalizeList(response) {
        response = response || {};
        response.items = (response.items || []).map(normalizeRecord);
        response.total = Number(response.total || response.items.length);
        response.page = Number(response.page || 1);
        response.pageSize = Number(response.pageSize || defaults.pageSize);
        return response;
      }

      function cacheKey(options) {
        return angular.toJson(buildQuery(options));
      }

      function list(options) {
        var query = buildQuery(options);
        var key = cacheKey(query);
        var cached = cache.get(key);

        if (cached) {
          EventBus.publish('${eventPrefix}.cache.hit', { key: key, query: query });
          return $q.when(clone(cached));
        }

        return ApiClient.get(apiPath, { params: query }).then(function remember(response) {
          var normalized = normalizeList(response);
          cache.put(key, normalized);
          EventBus.publish('${eventPrefix}.loaded', {
            total: normalized.total,
            page: normalized.page,
            query: query
          });
          return clone(normalized);
        });
      }

      function get(id) {
        if (!id) {
          return $q.reject({ message: 'A record id is required.' });
        }

        return ApiClient.get(apiPath + '/' + encodeURIComponent(id)).then(function normalizeSingle(record) {
          return normalizeRecord(record);
        });
      }

      function save(record) {
        var payload = normalizeRecord(record);
        payload.lastTouchedAt = new Date().toISOString();
        payload.legacyCode = payload.legacyCode || defaults.auditCode;

        if (payload.id) {
          return ApiClient.put(apiPath + '/' + encodeURIComponent(payload.id), payload).then(function afterUpdate(updated) {
            cache.removeAll();
            EventBus.publish('${eventPrefix}.updated', updated);
            return normalizeRecord(updated);
          });
        }

        return ApiClient.post(apiPath, payload).then(function afterCreate(created) {
          cache.removeAll();
          EventBus.publish('${eventPrefix}.created', created);
          return normalizeRecord(created);
        });
      }

      function approve(record) {
        var payload = buildAuditEnvelope(record, 'approve');
        return ApiClient.post(apiPath + '/' + encodeURIComponent(record.id) + '/approve', payload).then(function afterApproval(approved) {
          cache.removeAll();
          EventBus.publish('${eventPrefix}.approved', approved);
          return normalizeRecord(approved);
        });
      }

      function buildAuditEnvelope(record, action) {
        return {
          action: action,
          recordId: record && record.id,
          legacyCode: record && record.legacyCode ? record.legacyCode : defaults.auditCode,
          ownerGroup: defaults.ownerGroup,
          workflow: workflowSteps.map(function copyStep(step) {
            return angular.extend({}, step, {
              completed: step.key === action,
              touchedAt: new Date().toISOString()
            });
          }),
          fields: legacyFieldMap.map(function copyField(field) {
            return angular.extend({}, field, {
              value: record ? record[field.key] : null
            });
          })
        };
      }

      function transition(record, nextStatus) {
        var deferred = $q.defer();
        var draft = normalizeRecord(record);
        draft.status = nextStatus || 'review';
        draft.lastTouchedAt = new Date().toISOString();

        $timeout(function finishTransition() {
          deferred.resolve(draft);
        }, 5);

        return deferred.promise.then(save);
      }

      function bulkApply(records, action) {
        var queue = (records || []).map(function queueRecord(record) {
          if (action === 'approve') {
            return approve(record);
          }
          return transition(record, action || 'review');
        });

        return $q.all(queue).then(function summarize(results) {
          return {
            action: action,
            count: results.length,
            records: results
          };
        });
      }

      function validationRules() {
        return legacyFieldMap.map(function buildRule(field) {
          return {
            field: field.key,
            required: field.required,
            locked: field.locked,
            message: field.label + (field.required ? ' is required' : ' is optional'),
            severity: field.locked ? 'warning' : 'info'
          };
        });
      }

      function workflowDefinition() {
        return workflowSteps.map(function copy(step) {
          return angular.copy(step);
        });
      }

      function exportSnapshot(records) {
        return {
          exportedAt: new Date().toISOString(),
          source: '${serviceName}',
          domain: defaults.domain,
          feature: defaults.feature,
          rows: (records || []).map(normalizeRecord),
          rules: validationRules(),
          workflow: workflowDefinition()
        };
      }

      return {
        list: list,
        get: get,
        save: save,
        approve: approve,
        transition: transition,
        bulkApply: bulkApply,
        validationRules: validationRules,
        workflowDefinition: workflowDefinition,
        exportSnapshot: exportSnapshot,
        normalizeRecord: normalizeRecord,
        buildAuditEnvelope: buildAuditEnvelope
      };
    }
  ]);
})(window.angular);
`;
}

function controllerSource(domain, feature) {
  const domainPascal = pascalCase(domain.key);
  const featurePascal = pascalCase(feature.key);
  const controllerName = `${domainPascal}${featurePascal}Controller`;
  const serviceName = `${domainPascal}${featurePascal}LegacyService`;
  const stateLines = statuses.map((status, index) => {
    return `        ${status}: { label: ${json(titleCase(status))}, ordinal: ${index + 1}, visible: true, count: 0 }`;
  }).join(',\n');

  return `(function define${controllerName}(angular) {
  'use strict';

  angular.module('legacyOps').controller('${controllerName}', [
    '$scope',
    '$rootScope',
    '$filter',
    '$timeout',
    '${serviceName}',
    'PermissionService',
    'EventBus',
    function ${controllerName}($scope, $rootScope, $filter, $timeout, ${serviceName}, PermissionService, EventBus) {
      var vm = this;
      var pendingSearch = null;
      var unbinders = [];

      vm.domainKey = ${json(domain.key)};
      vm.domainName = ${json(domain.name)};
      vm.featureKey = ${json(feature.key)};
      vm.featureName = ${json(feature.name)};
      vm.ownerGroup = ${json(domain.owner)};
      vm.rows = [];
      vm.selectedRows = [];
      vm.activeRecord = null;
      vm.error = null;
      vm.busy = false;
      vm.lastRefreshedAt = null;
      vm.query = {
        q: '',
        page: 1,
        pageSize: 15,
        status: 'all',
        includeArchived: false,
        assignedToMe: false,
        sortBy: 'updatedAt',
        sortDirection: 'desc'
      };
      vm.statusBuckets = {
${stateLines}
      };
      vm.permissions = {
        canRead: PermissionService.can('read'),
        canCreate: PermissionService.can('create'),
        canUpdate: PermissionService.can('update'),
        canDelete: PermissionService.can('delete'),
        canApprove: PermissionService.can('approve'),
        canExport: PermissionService.can('export')
      };

      vm.activate = function activate() {
        vm.busy = true;
        return ${serviceName}.list(vm.query).then(function assignRows(response) {
          vm.rows = response.items;
          vm.total = response.total;
          vm.activeRecord = vm.rows.length ? vm.rows[0] : null;
          rebuildStatusBuckets(vm.rows);
          vm.lastRefreshedAt = new Date().toISOString();
          EventBus.publish('${domain.key}.${feature.key}.controller.activated', {
            count: vm.rows.length,
            total: vm.total
          });
        }, function handleLoadError(error) {
          vm.error = error.message || 'Unable to load ${feature.name}.';
        }).finally(function clearBusy() {
          vm.busy = false;
        });
      };

      vm.search = function search() {
        if (pendingSearch) {
          $timeout.cancel(pendingSearch);
        }

        pendingSearch = $timeout(function delayedSearch() {
          vm.query.page = 1;
          vm.activate();
        }, 120);
      };

      vm.selectRecord = function selectRecord(record, event) {
        if (event && event.ctrlKey) {
          toggleSelected(record);
          return;
        }
        vm.activeRecord = record;
        vm.selectedRows = record ? [record] : [];
      };

      vm.isSelected = function isSelected(record) {
        return vm.selectedRows.some(function selected(row) {
          return row.id === record.id;
        });
      };

      vm.save = function save(record) {
        vm.busy = true;
        return ${serviceName}.save(record).then(function afterSave(saved) {
          vm.activeRecord = saved;
          return vm.activate();
        }).finally(function clearBusy() {
          vm.busy = false;
        });
      };

      vm.approve = function approve(record) {
        if (!vm.permissions.canApprove) {
          vm.error = 'Approval is not allowed for the current role.';
          return;
        }

        vm.busy = true;
        return ${serviceName}.approve(record).then(function afterApprove(approved) {
          vm.activeRecord = approved;
          return vm.activate();
        }).finally(function clearBusy() {
          vm.busy = false;
        });
      };

      vm.bulkApprove = function bulkApprove() {
        if (!vm.selectedRows.length) {
          vm.error = 'Select records before running a bulk approval.';
          return;
        }

        return ${serviceName}.bulkApply(vm.selectedRows, 'approve').then(function afterBulk(summary) {
          vm.error = null;
          EventBus.publish('${domain.key}.${feature.key}.bulk.completed', summary);
          return vm.activate();
        });
      };

      vm.exportRows = function exportRows() {
        var snapshot = ${serviceName}.exportSnapshot(vm.selectedRows.length ? vm.selectedRows : vm.rows);
        vm.lastExportLabel = $filter('date')(snapshot.exportedAt, 'medium');
        EventBus.publish('${domain.key}.${feature.key}.export.created', snapshot);
        return snapshot;
      };

      function toggleSelected(record) {
        var existing = vm.selectedRows.filter(function selected(row) {
          return row.id === record.id;
        })[0];

        if (existing) {
          vm.selectedRows = vm.selectedRows.filter(function keep(row) {
            return row.id !== record.id;
          });
        } else {
          vm.selectedRows.push(record);
        }
      }

      function rebuildStatusBuckets(rows) {
        angular.forEach(vm.statusBuckets, function reset(bucket) {
          bucket.count = 0;
        });

        angular.forEach(rows, function count(row) {
          if (vm.statusBuckets[row.status]) {
            vm.statusBuckets[row.status].count += 1;
          }
        });
      }

      unbinders.push($scope.$watch(function watchQueryText() {
        return vm.query.q;
      }, function reactToQuery(newValue, oldValue) {
        if (newValue !== oldValue) {
          vm.search();
        }
      }));

      unbinders.push($scope.$watchCollection(function watchSelectedRows() {
        return vm.selectedRows;
      }, function publishSelection(rows) {
        $rootScope.$broadcast('${domain.key}.${feature.key}.selection.changed', {
          ids: rows.map(function mapId(row) { return row.id; }),
          count: rows.length
        });
      }));

      unbinders.push(EventBus.subscribe($scope, '${domain.key}.${feature.key}.refresh.requested', function onExternalRefresh() {
        vm.activate();
      }));

      $scope.$on('$destroy', function destroyController() {
        angular.forEach(unbinders, function unbind(fn) {
          if (angular.isFunction(fn)) {
            fn();
          }
        });
        if (pendingSearch) {
          $timeout.cancel(pendingSearch);
        }
      });

      vm.activate();
    }
  ]);
})(window.angular);
`;
}

function directiveSource(domain, feature) {
  const domainPascal = pascalCase(domain.key);
  const featurePascal = pascalCase(feature.key);
  const directiveName = `${camelCase(domain.key)}${featurePascal}Panel`;

  return `(function define${domainPascal}${featurePascal}PanelDirective(angular) {
  'use strict';

  angular.module('legacyOps').directive('${directiveName}', [
    '$compile',
    '$timeout',
    'EventBus',
    function ${domainPascal}${featurePascal}PanelDirective($compile, $timeout, EventBus) {
      return {
        restrict: 'E',
        scope: {
          record: '=',
          options: '=?',
          onAction: '&?'
        },
        transclude: true,
        template:
          '<section class="legacy-card generated-card ${domain.key}-${feature.key}">' +
          '  <header class="generated-card-header">' +
          '    <h4>{{ record.title || "No record selected" }}</h4>' +
          '    <span class="legacy-status legacy-status-{{ record.status }}">{{ record.status || "unknown" }}</span>' +
          '  </header>' +
          '  <div class="generated-card-body">' +
          '    <dl class="dl-horizontal">' +
          '      <dt>Domain</dt><dd>${domain.name}</dd>' +
          '      <dt>Feature</dt><dd>${feature.name}</dd>' +
          '      <dt>Owner</dt><dd>{{ record.owner || "${domain.owner}" }}</dd>' +
          '      <dt>Amount</dt><dd>{{ record.amount | currency }}</dd>' +
          '      <dt>Updated</dt><dd>{{ record.updatedAt | date:"medium" }}</dd>' +
          '    </dl>' +
          '    <div class="legacy-generated-extra"></div>' +
          '    <div ng-transclude></div>' +
          '  </div>' +
          '  <footer>' +
          '    <button type="button" class="btn btn-xs btn-default legacy-generated-action">Mark Review</button>' +
          '  </footer>' +
          '</section>',
        compile: function compileGeneratedPanel(templateElement, templateAttributes) {
          templateElement.addClass('legacy-compile-phase');
          templateElement.attr('data-legacy-directive', '${directiveName}');

          return {
            pre: function preLink(scope, element) {
              scope.options = scope.options || {};
              scope.renderState = {
                compiledAt: new Date().toISOString(),
                directive: '${directiveName}',
                domain: '${domain.key}',
                feature: '${feature.key}'
              };
              element.attr('data-domain', scope.renderState.domain);
              element.attr('data-feature', scope.renderState.feature);
            },
            post: function postLink(scope, element, attrs) {
              var pendingRender = null;
              var childScope = null;
              var actionButton = element.find('button');

              function setStatusClass(status) {
                element.attr('data-status', status || 'unknown');
                element.toggleClass('is-approved', status === 'approved');
                element.toggleClass('is-pending', status === 'pending' || status === 'review');
                element.toggleClass('is-closed', status === 'closed');
              }

              function renderAdditionalTemplate() {
                var host = element.find('.legacy-generated-extra');
                host.empty();

                if (childScope) {
                  childScope.$destroy();
                  childScope = null;
                }

                if (scope.options.extraTemplate) {
                  childScope = scope.$new();
                  childScope.record = scope.record;
                  host.append($compile(scope.options.extraTemplate)(childScope));
                }
              }

              function queueRender() {
                if (pendingRender) {
                  $timeout.cancel(pendingRender);
                }
                pendingRender = $timeout(renderAdditionalTemplate, 25);
              }

              actionButton.on('click', function onActionClick() {
                scope.$applyAsync(function applyLegacyAction() {
                  EventBus.publish('${domain.key}.${feature.key}.directive.action', {
                    id: scope.record && scope.record.id,
                    status: scope.record && scope.record.status,
                    source: '${directiveName}'
                  });

                  if (scope.onAction) {
                    scope.onAction({ record: scope.record, action: 'review' });
                  }
                });
              });

              scope.$watch('record.status', function watchStatus(status) {
                setStatusClass(status);
              });

              scope.$watch('options.extraTemplate', function watchExtraTemplate(newValue, oldValue) {
                if (newValue !== oldValue) {
                  queueRender();
                }
              });

              scope.$watch('record', function watchRecord() {
                queueRender();
              });

              attrs.$observe('mode', function observeMode(mode) {
                element.attr('data-mode', mode || 'readonly');
              });

              scope.$on('$destroy', function destroyDirective() {
                actionButton.off('click');
                if (pendingRender) {
                  $timeout.cancel(pendingRender);
                }
                if (childScope) {
                  childScope.$destroy();
                }
              });
            }
          };
        }
      };
    }
  ]);
})(window.angular);
`;
}

function filterSource(domain, feature) {
  const domainPascal = pascalCase(domain.key);
  const featurePascal = pascalCase(feature.key);
  const filterName = `${camelCase(domain.key)}${featurePascal}LegacyLabel`;
  const statusLines = statuses.map((status) => {
    return `        ${status}: ${json(titleCase(status))}`;
  }).join(',\n');

  return `(function define${domainPascal}${featurePascal}LabelFilter(angular) {
  'use strict';

  angular.module('legacyOps').filter('${filterName}', [
    function ${domainPascal}${featurePascal}LabelFilter() {
      var statusLabels = {
${statusLines}
      };
      var modeLabels = {
        short: '${feature.name}',
        long: '${domain.name} - ${feature.name}',
        audit: '${domain.owner} / ${feature.name}',
        code: '${domain.key.toUpperCase()}-${feature.key.toUpperCase()}',
        route: '${domain.key}/${feature.key}'
      };

      function humanize(value) {
        if (value === null || angular.isUndefined(value)) {
          return '';
        }

        return String(value)
          .replace(/[-_]/g, ' ')
          .replace(/([a-z])([A-Z])/g, '$1 $2')
          .replace(/\\b\\w/g, function capitalize(letter) {
            return letter.toUpperCase();
          });
      }

      function statusLabel(value) {
        return statusLabels[value] || humanize(value);
      }

      function amountBand(value) {
        var amount = Number(value || 0);
        if (amount >= 100000) {
          return 'Strategic';
        }
        if (amount >= 50000) {
          return 'Managed';
        }
        if (amount >= 10000) {
          return 'Standard';
        }
        return 'Low Touch';
      }

      function modeLabel(mode) {
        return modeLabels[mode] || modeLabels.long;
      }

      return function legacyLabel(input, mode) {
        if (mode === 'status') {
          return statusLabel(input);
        }

        if (mode === 'amountBand') {
          return amountBand(input);
        }

        if (mode === 'domain') {
          return '${domain.name}';
        }

        if (mode === 'feature') {
          return '${feature.name}';
        }

        if (mode === 'mode') {
          return modeLabel(input);
        }

        return humanize(input);
      };
    }
  ]);
})(window.angular);
`;
}

function templateSource(domain, feature) {
  const domainPascal = pascalCase(domain.key);
  const featurePascal = pascalCase(feature.key);
  const controllerName = `${domainPascal}${featurePascal}Controller`;
  const directiveName = `${camelCase(domain.key)}${featurePascal}Panel`;

  return `<section class="legacy-generated-screen" ng-controller="${controllerName} as vm">
  <div class="legacy-toolbar">
    <input class="form-control" ng-model="vm.query.q" placeholder="Search ${feature.name}">
    <select class="form-control" ng-model="vm.query.status">
      <option value="all">All statuses</option>
      <option value="open">Open</option>
      <option value="review">Review</option>
      <option value="approved">Approved</option>
      <option value="closed">Closed</option>
    </select>
    <button class="btn btn-default" type="button" ng-click="vm.activate()">Refresh</button>
    <button class="btn btn-primary" type="button" ng-click="vm.bulkApprove()">Bulk Approve</button>
    <button class="btn btn-link" type="button" ng-click="vm.exportRows()">Export</button>
  </div>

  <div class="legacy-grid">
    <table class="table table-condensed table-hover">
      <thead>
        <tr>
          <th>Record</th>
          <th>Owner</th>
          <th>Status</th>
          <th>Amount</th>
          <th>Updated</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr ng-repeat="row in vm.rows" ng-click="vm.selectRecord(row, $event)" ng-class="{ active: vm.isSelected(row) }">
          <td>{{ row.title }}</td>
          <td>{{ row.owner }}</td>
          <td>{{ row.status | ${camelCase(domain.key)}${featurePascal}LegacyLabel:'status' }}</td>
          <td>{{ row.amount | currency }}</td>
          <td>{{ row.updatedAt | date:'short' }}</td>
          <td><button class="btn btn-xs btn-primary" type="button" ng-click="$event.stopPropagation(); vm.approve(row)">Approve</button></td>
        </tr>
      </tbody>
    </table>
  </div>

  <${directiveName} record="vm.activeRecord" options="{ extraTemplate: '<strong>Legacy extension slot</strong>' }"></${directiveName}>
</section>
`;
}

function buildRegistry() {
  const registryDomains = domains.map((domain) => {
    const features = featureBlueprints.map((featureKey, index) => {
      const featureName = titleCase(featureKey);
      return {
        key: featureKey,
        name: featureName,
        description: `${featureName} workspace owned by ${domain.owner}.`,
        serviceName: `${pascalCase(domain.key)}${pascalCase(featureKey)}LegacyService`,
        controllerName: `${pascalCase(domain.key)}${pascalCase(featureKey)}Controller`,
        templateUrl: `src/app/generated/modules/${domain.key}/${featureKey}/${featureKey}.html`,
        legacyCode: legacyCode(domain, { key: featureKey }, index + 1),
        routeWeight: index + 1
      };
    });

    return {
      key: domain.key,
      name: domain.name,
      owner: domain.owner,
      features
    };
  });

  return {
    domains: registryDomains,
    metrics: {
      domainCount: registryDomains.length,
      featureCount: registryDomains.reduce((sum, domain) => sum + domain.features.length, 0),
      generatedAt: new Date('2026-07-09T00:00:00.000Z').toISOString()
    }
  };
}

function registrySource(registry) {
  return `(function defineLegacyRegistryConstant(angular) {
  'use strict';

  angular.module('legacyOps').constant('LEGACY_REGISTRY', ${JSON.stringify(registry, null, 2)});
})(window.angular);
`;
}

function buildFixtures(registry) {
  const records = {};
  const recentActivity = [];

  registry.domains.forEach((domain, domainIndex) => {
    domain.features.forEach((feature, featureIndex) => {
      const key = `${domain.key}:${feature.key}`;
      records[key] = [];

      for (let rowIndex = 0; rowIndex < 24; rowIndex += 1) {
        const status = statuses[(domainIndex + featureIndex + rowIndex) % statuses.length];
        const owner = owners[(domainIndex + featureIndex + rowIndex) % owners.length];
        const amount = 1000 + (domainIndex + 1) * 2750 + (featureIndex + 1) * 725 + rowIndex * 117;
        const updatedDay = ((rowIndex + featureIndex) % 27) + 1;
        const record = {
          id: `${domain.key.toUpperCase()}-${feature.key.toUpperCase()}-${String(rowIndex + 1).padStart(4, '0')}`,
          title: `${feature.name} ${String(rowIndex + 1).padStart(2, '0')}`,
          domain: domain.key,
          feature: feature.key,
          owner,
          status,
          amount,
          currency: 'USD',
          region: ['North', 'South', 'East', 'West'][(rowIndex + domainIndex) % 4],
          priority: ['Low', 'Medium', 'High', 'Critical'][(rowIndex + featureIndex) % 4],
          legacyCode: feature.legacyCode,
          sourceSystem: ['MAINFRAME', 'LOTUS', 'ACCESS_DB', 'CLASSIC_CRM'][(rowIndex + domainIndex) % 4],
          updatedAt: `2026-06-${String(updatedDay).padStart(2, '0')}T10:${String((rowIndex * 7) % 60).padStart(2, '0')}:00.000Z`,
          comments: [
            `Legacy note for ${feature.name}.`,
            `Owned by ${domain.owner}.`,
            `Migration batch ${domainIndex + 1}-${featureIndex + 1}.`
          ]
        };
        records[key].push(record);

        if (recentActivity.length < 30 && rowIndex < 2) {
          recentActivity.push({
            when: record.updatedAt,
            area: domain.name,
            event: `${feature.name} ${record.id}`,
            status: status
          });
        }
      }
    });
  });

  return {
    registry,
    records,
    dashboard: {
      metrics: [
        { label: 'Domains', value: registry.metrics.domainCount, hint: 'enterprise areas' },
        { label: 'Features', value: registry.metrics.featureCount, hint: 'legacy workspaces' },
        { label: 'Mock Records', value: Object.keys(records).reduce((sum, key) => sum + records[key].length, 0), hint: 'fixture rows' },
        { label: 'AngularJS Files', value: registry.metrics.featureCount * 4, hint: 'generated JS artifacts' }
      ],
      recentActivity
    }
  };
}

function generate() {
  fs.rmSync(generatedDir, { recursive: true, force: true });
  ensureDir(generatedDir);
  ensureDir(fixturesDir);

  const registry = buildRegistry();
  writeFile(path.join(generatedDir, 'legacy-registry.constant.js'), registrySource(registry));

  registry.domains.forEach((domain) => {
    domain.features.forEach((feature) => {
      const featureDir = path.join(generatedDir, 'modules', domain.key, feature.key);
      writeFile(path.join(featureDir, `${feature.key}.service.js`), serviceSource(domain, feature));
      writeFile(path.join(featureDir, `${feature.key}.controller.js`), controllerSource(domain, feature));
      writeFile(path.join(featureDir, `${feature.key}.directive.js`), directiveSource(domain, feature));
      writeFile(path.join(featureDir, `${feature.key}.filter.js`), filterSource(domain, feature));
      writeFile(path.join(featureDir, `${feature.key}.html`), templateSource(domain, feature));
    });
  });

  writeFile(fixturesPath, JSON.stringify(buildFixtures(registry), null, 2) + '\n');

  console.log(`Generated ${registry.metrics.featureCount} legacy features across ${registry.metrics.domainCount} domains.`);
  console.log(`Generated source directory: ${path.relative(rootDir, generatedDir)}`);
  console.log(`Generated fixtures: ${path.relative(rootDir, fixturesPath)}`);
}

generate();
