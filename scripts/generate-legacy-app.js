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

const uiVariants = [
  'data-grid-drawer',
  'multi-step-wizard',
  'kanban-workflow',
  'tree-detail',
  'audit-timeline',
  'report-builder',
  'permission-matrix',
  'calendar-scheduler',
  'import-preview',
  'modal-approval'
];

const serviceStyles = [
  'http-cached',
  'resource-adapter',
  'hybrid-resource',
  'batch-http',
  'event-sourced'
];

const roleNames = ['Admin', 'Manager', 'Analyst', 'Auditor', 'Read Only'];
const actionNames = ['Read', 'Create', 'Update', 'Delete', 'Approve', 'Export', 'Override'];
const reportDimensions = ['Region', 'Owner', 'Status', 'Priority', 'Source System', 'Business Unit'];
const reportMeasures = ['Amount', 'Aging Days', 'SLA Hours', 'Risk Score', 'Exception Count'];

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

function directiveElementName(domain, feature) {
  return `${domain.key}-${feature.key}-panel`;
}

function variantAt(domainIndex, featureIndex) {
  return uiVariants[(domainIndex * featureBlueprints.length + featureIndex) % uiVariants.length];
}

function serviceStyleAt(domainIndex, featureIndex) {
  return serviceStyles[(domainIndex + featureIndex) % serviceStyles.length];
}

function routeDepthFor(domainIndex, featureIndex) {
  return 1 + ((domainIndex + featureIndex) % 4);
}

function complexityScoreFor(domainIndex, featureIndex, uiVariant, serviceStyle) {
  return 50 + (domainIndex + 1) * 4 + (featureIndex + 1) * 3 + uiVariants.indexOf(uiVariant) * 5 + serviceStyles.indexOf(serviceStyle) * 4;
}

function emptyComplexityModelSource() {
  return `{
          treeNodes: [],
          calendarEvents: [],
          reportDefinitions: [],
          importBatches: [],
          auditTrail: [],
          workflowLanes: [],
          permissionMatrix: [],
          wizardSteps: [],
          gridColumns: [],
          integrationChecks: []
        }`;
}

function serviceSource(domain, feature) {
  const domainPascal = pascalCase(domain.key);
  const featurePascal = pascalCase(feature.key);
  const serviceName = `${domainPascal}${featurePascal}LegacyService`;
  const resourceAdapterName = `${domainPascal}${featurePascal}ResourceAdapter`;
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
    '${resourceAdapterName}',
    function ${serviceName}($q, $timeout, $cacheFactory, $filter, ApiClient, EventBus, ${resourceAdapterName}) {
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
        auditCode: ${json(legacyCode(domain, feature, 1))},
        uiVariant: ${json(feature.uiVariant)},
        serviceStyle: ${json(feature.serviceStyle)},
        routeDepth: ${feature.routeDepth},
        usesModal: ${feature.usesModal},
        usesResource: ${feature.usesResource},
        complexityScore: ${feature.complexityScore}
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

      function resourcePreview(options) {
        if (!defaults.usesResource) {
          return $q.when({
            style: defaults.serviceStyle,
            resourceEnabled: false,
            items: []
          });
        }

        return ${resourceAdapterName}.list(buildQuery(options)).then(function normalizeResourceList(response) {
          var normalized = normalizeList(response);
          normalized.resourceEnabled = true;
          normalized.style = defaults.serviceStyle;
          return normalized;
        });
      }

      function complexityModel(options) {
        var query = buildQuery(options);
        return ApiClient.get(apiPath + '/complexity', { params: query }).then(function normalizeModel(model) {
          model = angular.extend(${emptyComplexityModelSource()}, model || {});
          model.metadata = angular.extend({}, model.metadata || {}, {
            uiVariant: defaults.uiVariant,
            serviceStyle: defaults.serviceStyle,
            routeDepth: defaults.routeDepth,
            usesModal: defaults.usesModal,
            usesResource: defaults.usesResource,
            complexityScore: defaults.complexityScore
          });
          return model;
        }, function fallbackModel() {
          return ${emptyComplexityModelSource()};
        });
      }

      function variantMetadata() {
        return angular.copy({
          domain: defaults.domain,
          feature: defaults.feature,
          ownerGroup: defaults.ownerGroup,
          uiVariant: defaults.uiVariant,
          serviceStyle: defaults.serviceStyle,
          routeDepth: defaults.routeDepth,
          usesModal: defaults.usesModal,
          usesResource: defaults.usesResource,
          complexityScore: defaults.complexityScore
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
          workflow: workflowDefinition(),
          variant: variantMetadata()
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
        buildAuditEnvelope: buildAuditEnvelope,
        complexityModel: complexityModel,
        resourcePreview: resourcePreview,
        variantMetadata: variantMetadata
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
  const rulesName = `${domainPascal}${featurePascal}Rules`;
  const metaName = `${domainPascal}${featurePascal}ComplexityMeta`;
  const flagsName = `${domainPascal}${featurePascal}RuntimeFlags`;
  const stateLines = statuses.map((status, index) => {
    return `        ${status}: { label: ${json(titleCase(status))}, ordinal: ${index + 1}, visible: true, count: 0 }`;
  }).join(',\n');

  return `(function define${controllerName}(angular) {
  'use strict';

  angular.module('legacyOps').controller('${controllerName}', [
    '$scope',
    '$rootScope',
    '$q',
    '$filter',
    '$timeout',
    '$uibModal',
    '${serviceName}',
    '${rulesName}',
    '${metaName}',
    '${flagsName}',
    'PermissionService',
    'EventBus',
    function ${controllerName}($scope, $rootScope, $q, $filter, $timeout, $uibModal, ${serviceName}, ${rulesName}, ${metaName}, ${flagsName}, PermissionService, EventBus) {
      var vm = this;
      var pendingSearch = null;
      var unbinders = [];

      vm.domainKey = ${json(domain.key)};
      vm.domainName = ${json(domain.name)};
      vm.featureKey = ${json(feature.key)};
      vm.featureName = ${json(feature.name)};
      vm.ownerGroup = ${json(domain.owner)};
      vm.uiVariant = ${json(feature.uiVariant)};
      vm.serviceStyle = ${json(feature.serviceStyle)};
      vm.complexityScore = ${feature.complexityScore};
      vm.routeDepth = ${feature.routeDepth};
      vm.legacyRules = ${rulesName}.all();
      vm.complexityMeta = ${metaName};
      vm.runtimeFlags = ${flagsName};
      vm.rows = [];
      vm.selectedRows = [];
      vm.activeRecord = null;
      vm.activeTreeNode = null;
      vm.activeWizardStep = 0;
      vm.reportSelection = {
        dimensions: [],
        measures: []
      };
      vm.complexity = ${emptyComplexityModelSource()};
      vm.resourcePreview = {
        resourceEnabled: false,
        items: []
      };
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
        return $q.all([
          ${serviceName}.list(vm.query),
          ${serviceName}.complexityModel(vm.query),
          ${serviceName}.resourcePreview(vm.query)
        ]).then(function assignRows(results) {
          var response = results[0];
          vm.complexity = results[1] || ${emptyComplexityModelSource()};
          vm.resourcePreview = results[2] || { resourceEnabled: false, items: [] };
          vm.rows = response.items;
          vm.total = response.total;
          vm.activeRecord = vm.activeRecord || (vm.rows.length ? vm.rows[0] : null);
          vm.activeTreeNode = vm.activeTreeNode || (vm.complexity.treeNodes.length ? vm.complexity.treeNodes[0] : null);
          initializeReportSelection();
          rebuildStatusBuckets(vm.rows);
          vm.lastRefreshedAt = new Date().toISOString();
          EventBus.publish('${domain.key}.${feature.key}.controller.activated', {
            count: vm.rows.length,
            total: vm.total,
            uiVariant: vm.uiVariant,
            serviceStyle: vm.serviceStyle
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

      vm.setWizardStep = function setWizardStep(index) {
        vm.activeWizardStep = Math.max(0, Math.min(index, vm.complexity.wizardSteps.length - 1));
      };

      vm.nextWizardStep = function nextWizardStep() {
        vm.setWizardStep(vm.activeWizardStep + 1);
      };

      vm.previousWizardStep = function previousWizardStep() {
        vm.setWizardStep(vm.activeWizardStep - 1);
      };

      vm.selectTreeNode = function selectTreeNode(node) {
        vm.activeTreeNode = node;
        EventBus.publish('${domain.key}.${feature.key}.tree.selected', node);
      };

      vm.moveCard = function moveCard(record, lane) {
        record.status = lane.status;
        return ${serviceName}.transition(record, lane.status).then(function afterMove(updated) {
          vm.activeRecord = updated;
          return vm.activate();
        });
      };

      vm.toggleReportDimension = function toggleReportDimension(dimension) {
        toggleValue(vm.reportSelection.dimensions, dimension);
      };

      vm.toggleReportMeasure = function toggleReportMeasure(measure) {
        toggleValue(vm.reportSelection.measures, measure);
      };

      vm.previewImportBatch = function previewImportBatch(batch) {
        vm.activeImportBatch = batch;
        EventBus.publish('${domain.key}.${feature.key}.import.previewed', batch);
      };

      vm.openApprovalModal = function openApprovalModal(record) {
        vm.activeRecord = record || vm.activeRecord;
        return $uibModal.open({
          animation: true,
          size: 'lg',
          template:
            '<div class="modal-header">' +
            '  <h3 class="modal-title">Nested Approval - ${feature.name}</h3>' +
            '</div>' +
            '<div class="modal-body">' +
            '  <p>Approving {{ modal.record.title }} through a generated nested modal flow.</p>' +
            '  <div class="legacy-modal-backdrop-note">Service style: ${feature.serviceStyle}; variant: ${feature.uiVariant}</div>' +
            '  <pre>{{ modal.record | json }}</pre>' +
            '</div>' +
            '<div class="modal-footer">' +
            '  <button class="btn btn-default" type="button" ng-click="modal.cancel()">Cancel</button>' +
            '  <button class="btn btn-primary legacy-confirm-approval" type="button" ng-click="modal.approve()">Approve</button>' +
            '</div>',
          controller: ['$uibModalInstance', function GeneratedApprovalModalController($uibModalInstance) {
            var modal = this;
            modal.record = angular.copy(vm.activeRecord);
            modal.cancel = function cancel() {
              $uibModalInstance.dismiss('cancel');
            };
            modal.approve = function approve() {
              $uibModalInstance.close(modal.record);
            };
          }],
          controllerAs: 'modal'
        }).result.then(function approveFromModal(record) {
          return vm.approve(record);
        });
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

      function toggleValue(list, value) {
        var index = list.indexOf(value);
        if (index >= 0) {
          list.splice(index, 1);
        } else {
          list.push(value);
        }
      }

      function initializeReportSelection() {
        if (!vm.reportSelection.dimensions.length && vm.complexity.reportDefinitions.length) {
          vm.reportSelection.dimensions = vm.complexity.reportDefinitions[0].dimensions.slice(0, 2);
          vm.reportSelection.measures = vm.complexity.reportDefinitions[0].measures.slice(0, 2);
        }

        if (!vm.activeImportBatch && vm.complexity.importBatches.length) {
          vm.activeImportBatch = vm.complexity.importBatches[0];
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

function resourceAdapterSource(domain, feature) {
  const domainPascal = pascalCase(domain.key);
  const featurePascal = pascalCase(feature.key);
  const adapterName = `${domainPascal}${featurePascal}ResourceAdapter`;

  return `(function define${adapterName}(angular) {
  'use strict';

  angular.module('legacyOps').factory('${adapterName}', [
    '$resource',
    '$q',
    'APP_SETTINGS',
    function ${adapterName}($resource, $q, APP_SETTINGS) {
      var endpoint = $resource(APP_SETTINGS.apiBaseUrl + '/:domain/:feature/:id', {
        domain: '${domain.key}',
        feature: '${feature.key}',
        id: '@id'
      }, {
        list: {
          method: 'GET'
        },
        update: {
          method: 'PUT'
        },
        approve: {
          method: 'POST',
          url: APP_SETTINGS.apiBaseUrl + '/:domain/:feature/:id/approve'
        },
        complexity: {
          method: 'GET',
          url: APP_SETTINGS.apiBaseUrl + '/:domain/:feature/complexity'
        }
      });

      function plain(value) {
        return angular.fromJson(angular.toJson(value || {}));
      }

      function unwrap(resourceResult) {
        if (!resourceResult || !resourceResult.$promise) {
          return $q.when(plain(resourceResult));
        }

        return resourceResult.$promise.then(function resolveResource(response) {
          return plain(response);
        });
      }

      function list(query) {
        return unwrap(endpoint.list(angular.extend({}, query || {}, {
          domain: '${domain.key}',
          feature: '${feature.key}'
        })));
      }

      function get(id) {
        if (!id) {
          return $q.reject({ message: 'A record id is required for the resource adapter.' });
        }
        return unwrap(endpoint.get({
          domain: '${domain.key}',
          feature: '${feature.key}',
          id: id
        }));
      }

      function save(record) {
        record = angular.copy(record || {});
        if (record.id) {
          return unwrap(endpoint.update({
            domain: '${domain.key}',
            feature: '${feature.key}',
            id: record.id
          }, record));
        }

        return unwrap(endpoint.save({
          domain: '${domain.key}',
          feature: '${feature.key}'
        }, record));
      }

      function approve(record) {
        return unwrap(endpoint.approve({
          domain: '${domain.key}',
          feature: '${feature.key}',
          id: record.id
        }, record));
      }

      function complexity(query) {
        return unwrap(endpoint.complexity(angular.extend({}, query || {}, {
          domain: '${domain.key}',
          feature: '${feature.key}'
        })));
      }

      return {
        adapterType: 'ngResource',
        list: list,
        get: get,
        save: save,
        approve: approve,
        complexity: complexity
      };
    }
  ]);
})(window.angular);
`;
}

function configSource(domain, feature) {
  const domainPascal = pascalCase(domain.key);
  const featurePascal = pascalCase(feature.key);
  const providerName = `${domainPascal}${featurePascal}Rules`;
  const metaName = `${domainPascal}${featurePascal}ComplexityMeta`;
  const flagsName = `${domainPascal}${featurePascal}RuntimeFlags`;
  const serviceName = `${domainPascal}${featurePascal}LegacyService`;
  const stateName = `app.generated_${domain.key}_${feature.key.replace(/-/g, '_')}_${feature.uiVariant.replace(/-/g, '_')}`;
  const meta = {
    domainKey: domain.key,
    domainName: domain.name,
    featureKey: feature.key,
    featureName: feature.name,
    ownerGroup: domain.owner,
    uiVariant: feature.uiVariant,
    serviceStyle: feature.serviceStyle,
    routeDepth: feature.routeDepth,
    usesModal: feature.usesModal,
    usesResource: feature.usesResource,
    complexityScore: feature.complexityScore,
    stateName
  };
  const ruleLines = generatedFields.slice(0, 12).map((field, index) => {
    return `          { id: '${field}-${index + 1}', field: '${field}', severity: '${index % 2 === 0 ? 'warning' : 'info'}', message: '${titleCase(field.replace(/([A-Z])/g, '-$1').toLowerCase())} legacy validation ${index + 1}' }`;
  }).join(',\n');

  return `(function define${domainPascal}${featurePascal}ComplexityConfig(angular) {
  'use strict';

  angular.module('legacyOps')
    .constant('${metaName}', ${JSON.stringify(meta, null, 6)})
    .value('${flagsName}', {
      enableNestedRoutes: ${feature.routeDepth > 1},
      enableResourcePreview: ${feature.usesResource},
      enableModalApproval: ${feature.usesModal},
      enableLegacyDecorators: true,
      generatedAt: '2026-07-10T00:00:00.000Z'
    })
    .provider('${providerName}', function ${providerName}Provider() {
      var rules = [
${ruleLines}
      ];
      var thresholds = {
        low: 25,
        medium: 50,
        high: 75,
        critical: 90
      };

      this.registerRule = function registerRule(rule) {
        rules.push(angular.copy(rule));
      };

      this.setThreshold = function setThreshold(name, value) {
        thresholds[name] = Number(value);
      };

      this.$get = ['$filter', function ${providerName}Factory($filter) {
        function all() {
          return angular.copy(rules);
        }

        function threshold(name) {
          return thresholds[name];
        }

        function validate(record) {
          var failures = [];
          angular.forEach(rules, function eachRule(rule) {
            if (rule.severity === 'warning' && record && record.status === 'closed') {
              failures.push({
                id: rule.id,
                field: rule.field,
                label: $filter('uppercase')(rule.field),
                message: rule.message,
                severity: rule.severity
              });
            }
          });
          return failures;
        }

        function score(record) {
          var base = ${feature.complexityScore};
          var amount = Number(record && record.amount || 0);
          if (amount > 100000) {
            base += 15;
          }
          if (record && record.status === 'review') {
            base += 10;
          }
          return Math.min(100, base);
        }

        return {
          all: all,
          threshold: threshold,
          validate: validate,
          score: score
        };
      }];
    })
    .config([
      '${providerName}Provider',
      '$provide',
      '$stateProvider',
      function configure${domainPascal}${featurePascal}(${providerName}Provider, $provide, $stateProvider) {
        ${providerName}Provider.registerRule({
          id: '${feature.key}-route-depth',
          field: 'routeDepth',
          severity: '${feature.routeDepth > 2 ? 'warning' : 'info'}',
          message: 'Generated nested route depth ${feature.routeDepth}'
        });

        $provide.decorator('${serviceName}', [
          '$delegate',
          '${metaName}',
          function decorate${serviceName}($delegate, meta) {
            var originalExportSnapshot = $delegate.exportSnapshot;
            $delegate.exportSnapshot = function decoratedExportSnapshot(records) {
              var snapshot = originalExportSnapshot(records);
              snapshot.decoratedBy = '${providerName}';
              snapshot.decoratedAt = new Date().toISOString();
              snapshot.complexityMeta = angular.copy(meta);
              return snapshot;
            };
            $delegate.__complexityMeta = angular.copy(meta);
            return $delegate;
          }
        ]);

        $stateProvider.state('${stateName}', {
          url: '/generated/${domain.key}/${feature.key}/${feature.uiVariant}',
          templateUrl: '${feature.templateUrl}',
          data: {
            generated: true,
            routeDepth: ${feature.routeDepth},
            uiVariant: '${feature.uiVariant}',
            serviceStyle: '${feature.serviceStyle}'
          },
          resolve: {
            generatedFeature: ['LegacyRegistry', function resolveGeneratedFeature(LegacyRegistry) {
              return LegacyRegistry.resolveFeature('${domain.key}', '${feature.key}');
            }]
          }
        });
      }
    ])
    .run([
      '$rootScope',
      '${providerName}',
      '${flagsName}',
      function run${domainPascal}${featurePascal}($rootScope, ${providerName}, ${flagsName}) {
        $rootScope.$on('${domain.key}.${feature.key}.controller.activated', function rememberActivation(event, payload) {
          $rootScope.$broadcast('${domain.key}.${feature.key}.complexity.observed', {
            payload: payload,
            ruleCount: ${providerName}.all().length,
            flags: angular.copy(${flagsName})
          });
        });
      }
    ]);
})(window.angular);
`;
}

function templateSource(domain, feature) {
  const domainPascal = pascalCase(domain.key);
  const featurePascal = pascalCase(feature.key);
  const controllerName = `${domainPascal}${featurePascal}Controller`;
  const directiveElement = directiveElementName(domain, feature);
  const labelFilter = `${camelCase(domain.key)}${featurePascal}LegacyLabel`;
  const toolbar = `  <div class="legacy-toolbar">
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
  </div>`;

  const gridTable = `      <div class="legacy-grid">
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
              <td>{{ row.status | ${labelFilter}:'status' }}</td>
              <td>{{ row.amount | currency }}</td>
              <td>{{ row.updatedAt | date:'short' }}</td>
              <td><button class="btn btn-xs btn-primary" type="button" ng-click="$event.stopPropagation(); vm.approve(row)">Approve</button></td>
            </tr>
          </tbody>
        </table>
      </div>`;

  const shellStart = `<section class="legacy-generated-screen variant-${feature.uiVariant}" ng-controller="${controllerName} as vm">
${toolbar}
  <div class="alert alert-danger" ng-if="vm.error">{{ vm.error }}</div>
  <div class="legacy-card">
    <strong>Variant:</strong> {{ vm.uiVariant }} /
    <strong>Service:</strong> {{ vm.serviceStyle }} /
    <strong>Complexity:</strong> {{ vm.complexityScore }}
  </div>`;
  const shellEnd = `
</section>
`;

  const templates = {
    'data-grid-drawer': `${shellStart}
  <div class="variant-layout variant-two-column">
${gridTable}
    <aside class="legacy-detail-drawer">
      <h3>Detail Drawer</h3>
      <${directiveElement} record="vm.activeRecord" options="{ extraTemplate: '<strong>Drawer extension slot</strong>' }"></${directiveElement}>
      <h4>Resource Preview</h4>
      <pre>{{ vm.resourcePreview | json }}</pre>
    </aside>
  </div>${shellEnd}`,
    'multi-step-wizard': `${shellStart}
  <div class="legacy-wizard-panel">
    <div class="legacy-wizard-steps">
      <span class="legacy-wizard-step" ng-repeat="step in vm.complexity.wizardSteps" ng-class="{ active: $index === vm.activeWizardStep }" ng-click="vm.setWizardStep($index)">
        {{ step.sequence }}. {{ step.label }}
      </span>
    </div>
    <div class="row">
      <div class="col-sm-7">
        <h3>{{ vm.complexity.wizardSteps[vm.activeWizardStep].label }}</h3>
        <p>{{ vm.complexity.wizardSteps[vm.activeWizardStep].description }}</p>
        <div class="form-group" ng-repeat="field in vm.complexity.wizardSteps[vm.activeWizardStep].fields">
          <label>{{ field.label }}</label>
          <input class="form-control" ng-model="vm.activeRecord[field.key]" placeholder="{{ field.label }}">
        </div>
        <button class="btn btn-default" type="button" ng-click="vm.previousWizardStep()">Previous</button>
        <button class="btn btn-primary" type="button" ng-click="vm.nextWizardStep()">Next</button>
      </div>
      <div class="col-sm-5">
        <${directiveElement} record="vm.activeRecord"></${directiveElement}>
      </div>
    </div>
  </div>${shellEnd}`,
    'kanban-workflow': `${shellStart}
  <div class="legacy-kanban-board">
    <section class="legacy-kanban-lane" ng-repeat="lane in vm.complexity.workflowLanes">
      <h3>{{ lane.label }} <small>{{ lane.records.length }}</small></h3>
      <article class="legacy-kanban-card" ng-repeat="card in lane.records" ng-click="vm.selectRecord(card, $event)">
        <strong>{{ card.title }}</strong>
        <p>{{ card.owner }} / {{ card.amount | currency }}</p>
        <button class="btn btn-xs btn-default" type="button" ng-click="$event.stopPropagation(); vm.moveCard(card, lane)">Move Here</button>
      </article>
    </section>
  </div>
  <${directiveElement} record="vm.activeRecord"></${directiveElement}>${shellEnd}`,
    'tree-detail': `${shellStart}
  <div class="legacy-tree-layout">
    <aside class="legacy-tree-panel">
      <h3>Legacy Navigation Tree</h3>
      <ul class="legacy-tree-list">
        <li ng-repeat="node in vm.complexity.treeNodes">
          <div class="legacy-tree-node" ng-class="{ active: vm.activeTreeNode.id === node.id }" ng-click="vm.selectTreeNode(node)">
            {{ node.label }} <span class="badge">{{ node.children.length }}</span>
          </div>
          <ul>
            <li ng-repeat="child in node.children">
              <div class="legacy-tree-node" ng-click="vm.selectTreeNode(child)">{{ child.label }}</div>
            </li>
          </ul>
        </li>
      </ul>
    </aside>
    <main class="legacy-card">
      <h3>{{ vm.activeTreeNode.label || 'Select a tree node' }}</h3>
      <p>{{ vm.activeTreeNode.description }}</p>
      <${directiveElement} record="vm.activeRecord"></${directiveElement}>
    </main>
  </div>${shellEnd}`,
    'audit-timeline': `${shellStart}
  <div class="legacy-timeline">
    <article class="legacy-timeline-item" ng-repeat="event in vm.complexity.auditTrail">
      <h4>{{ event.action }} <small>{{ event.when | date:'medium' }}</small></h4>
      <p>{{ event.actor }} changed {{ event.field }} from {{ event.from }} to {{ event.to }}.</p>
      <span class="legacy-status legacy-status-{{ event.status }}">{{ event.status }}</span>
    </article>
  </div>${shellEnd}`,
    'report-builder': `${shellStart}
  <div class="legacy-report-builder">
    <aside class="legacy-report-panel">
      <h3>Dimensions</h3>
      <label class="checkbox" ng-repeat="dimension in vm.complexity.reportDefinitions[0].dimensions">
        <input type="checkbox" ng-checked="vm.reportSelection.dimensions.indexOf(dimension) >= 0" ng-click="vm.toggleReportDimension(dimension)"> {{ dimension }}
      </label>
      <h3>Measures</h3>
      <label class="checkbox" ng-repeat="measure in vm.complexity.reportDefinitions[0].measures">
        <input type="checkbox" ng-checked="vm.reportSelection.measures.indexOf(measure) >= 0" ng-click="vm.toggleReportMeasure(measure)"> {{ measure }}
      </label>
    </aside>
    <main class="legacy-card">
      <h3>Report Preview</h3>
      <div class="legacy-pill-list">
        <span class="legacy-pill" ng-repeat="dimension in vm.reportSelection.dimensions">{{ dimension }}</span>
        <span class="legacy-pill" ng-repeat="measure in vm.reportSelection.measures">{{ measure }}</span>
      </div>
${gridTable}
    </main>
    <aside class="legacy-report-panel">
      <h3>Definitions</h3>
      <pre>{{ vm.complexity.reportDefinitions | json }}</pre>
    </aside>
  </div>${shellEnd}`,
    'permission-matrix': `${shellStart}
  <div class="legacy-permission-matrix">
    <table class="table table-bordered table-condensed">
      <thead>
        <tr>
          <th>Role</th>
          <th ng-repeat="action in vm.complexity.permissionMatrix[0].actions">{{ action.name }}</th>
        </tr>
      </thead>
      <tbody>
        <tr ng-repeat="role in vm.complexity.permissionMatrix">
          <th>{{ role.role }}</th>
          <td ng-repeat="action in role.actions">
            <input type="checkbox" ng-model="action.allowed">
            <span>{{ action.reason }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>${shellEnd}`,
    'calendar-scheduler': `${shellStart}
  <div class="legacy-calendar-grid">
    <div class="legacy-calendar-day" ng-repeat="day in vm.complexity.calendarEvents">
      <strong>{{ day.date | date:'MMM d' }}</strong>
      <div ng-repeat="event in day.events">
        <span class="legacy-status legacy-status-{{ event.status }}">{{ event.status }}</span>
        <p>{{ event.title }}</p>
      </div>
    </div>
  </div>${shellEnd}`,
    'import-preview': `${shellStart}
  <div class="legacy-import-steps">
    <section class="legacy-import-step" ng-repeat="batch in vm.complexity.importBatches" ng-click="vm.previewImportBatch(batch)">
      <h3>{{ batch.name }}</h3>
      <p>{{ batch.rows }} rows / {{ batch.errors }} errors</p>
      <span class="legacy-status legacy-status-{{ batch.status }}">{{ batch.status }}</span>
    </section>
  </div>
  <div class="legacy-import-preview">
    <h3>{{ vm.activeImportBatch.name }}</h3>
    <table class="table table-condensed">
      <tbody>
        <tr ng-repeat="row in vm.activeImportBatch.previewRows">
          <td>{{ row.line }}</td>
          <td>{{ row.recordId }}</td>
          <td>{{ row.message }}</td>
        </tr>
      </tbody>
    </table>
  </div>${shellEnd}`,
    'modal-approval': `${shellStart}
  <div class="legacy-modal-stage">
    <p>This generated screen exercises nested UI Bootstrap modal approval flows.</p>
    <button class="btn btn-primary legacy-open-modal" type="button" ng-click="vm.openApprovalModal(vm.activeRecord)">Open Approval Modal</button>
  </div>
${gridTable}
  <${directiveElement} record="vm.activeRecord"></${directiveElement}>${shellEnd}`
  };

  return templates[feature.uiVariant] || templates['data-grid-drawer'];
}

function buildRegistry() {
  const registryDomains = domains.map((domain, domainIndex) => {
    const features = featureBlueprints.map((featureKey, index) => {
      const featureName = titleCase(featureKey);
      const uiVariant = variantAt(domainIndex, index);
      const serviceStyle = serviceStyleAt(domainIndex, index);
      const routeDepth = routeDepthFor(domainIndex, index);
      const usesModal = uiVariant === 'modal-approval' || index % 6 === 0;
      const usesResource = serviceStyle === 'resource-adapter' || serviceStyle === 'hybrid-resource';
      const complexityScore = complexityScoreFor(domainIndex, index, uiVariant, serviceStyle);
      return {
        key: featureKey,
        name: featureName,
        description: `${featureName} workspace owned by ${domain.owner}.`,
        serviceName: `${pascalCase(domain.key)}${pascalCase(featureKey)}LegacyService`,
        controllerName: `${pascalCase(domain.key)}${pascalCase(featureKey)}Controller`,
        templateUrl: `src/app/generated/modules/${domain.key}/${featureKey}/${featureKey}.html`,
        legacyCode: legacyCode(domain, { key: featureKey }, index + 1),
        routeWeight: index + 1,
        uiVariant,
        serviceStyle,
        routeDepth,
        usesModal,
        usesResource,
        complexityScore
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
      uiVariantCount: uiVariants.length,
      serviceStyleCount: serviceStyles.length,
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

function buildComplexityModel(domain, feature, rows, domainIndex, featureIndex) {
  const treeNodes = rows.slice(0, 5).map((row, index) => {
    return {
      id: `${row.id}-TREE`,
      label: `${feature.name} Folder ${index + 1}`,
      description: `Legacy tree node for ${row.title}.`,
      recordId: row.id,
      children: rows.slice(index + 1, index + 4).map((child, childIndex) => {
        return {
          id: `${child.id}-TREE-CHILD-${childIndex + 1}`,
          label: child.title,
          description: `Child node mapped from ${child.sourceSystem}.`,
          recordId: child.id,
          children: []
        };
      })
    };
  });

  const calendarEvents = Array.from({ length: 14 }).map((_, index) => {
    return {
      date: `2026-07-${String(index + 1).padStart(2, '0')}T09:00:00.000Z`,
      events: rows.slice(index % 6, (index % 6) + 3).map((row, eventIndex) => {
        return {
          id: `${row.id}-EVT-${eventIndex + 1}`,
          title: row.title,
          owner: row.owner,
          status: row.status,
          durationMinutes: 30 + eventIndex * 15
        };
      })
    };
  });

  const reportDefinitions = [
    {
      id: `${domain.key}-${feature.key}-executive`,
      name: `${feature.name} Executive Summary`,
      dimensions: reportDimensions,
      measures: reportMeasures,
      defaultSort: 'Amount',
      refreshMode: feature.serviceStyle
    },
    {
      id: `${domain.key}-${feature.key}-operations`,
      name: `${feature.name} Operations Drilldown`,
      dimensions: reportDimensions.slice().reverse(),
      measures: reportMeasures.slice().reverse(),
      defaultSort: 'Risk Score',
      refreshMode: 'manual'
    }
  ];

  const importBatches = Array.from({ length: 4 }).map((_, index) => {
    return {
      id: `${domain.key}-${feature.key}-batch-${index + 1}`,
      name: `${feature.name} Import Batch ${index + 1}`,
      rows: 500 + domainIndex * 25 + featureIndex * 10 + index * 37,
      errors: (domainIndex + featureIndex + index) % 9,
      status: statuses[(domainIndex + featureIndex + index) % statuses.length],
      previewRows: rows.slice(index, index + 5).map((row, rowIndex) => {
        return {
          line: rowIndex + 1,
          recordId: row.id,
          message: `Mapped ${row.title} from ${row.sourceSystem}.`
        };
      })
    };
  });

  const auditTrail = rows.slice(0, 18).map((row, index) => {
    return {
      id: `${row.id}-AUD-${index + 1}`,
      when: `2026-07-${String((index % 27) + 1).padStart(2, '0')}T${String((index % 9) + 8).padStart(2, '0')}:15:00.000Z`,
      actor: owners[(domainIndex + featureIndex + index) % owners.length],
      action: ['Created', 'Updated', 'Approved', 'Escalated', 'Reopened'][index % 5],
      field: generatedFields[index % generatedFields.length],
      from: statuses[index % statuses.length],
      to: statuses[(index + 2) % statuses.length],
      status: row.status
    };
  });

  const workflowLanes = ['open', 'review', 'approved', 'closed'].map((status, index) => {
    return {
      id: `${domain.key}-${feature.key}-${status}`,
      label: titleCase(status),
      status,
      wipLimit: 4 + index,
      records: rows.filter((row) => row.status === status).slice(0, 8)
    };
  });

  const permissionMatrix = roleNames.map((role, roleIndex) => {
    return {
      role,
      actions: actionNames.map((action, actionIndex) => {
        return {
          name: action,
          allowed: roleIndex === 0 || ((roleIndex + actionIndex + domainIndex + featureIndex) % 3 !== 0),
          reason: `${role} ${action} generated rule`
        };
      })
    };
  });

  const wizardSteps = generatedSteps.slice(0, 6).map((step, index) => {
    return {
      key: step,
      label: titleCase(step.replace(/([A-Z])/g, '-$1').toLowerCase()),
      sequence: index + 1,
      description: `${feature.name} wizard step ${index + 1} for ${domain.name}.`,
      fields: generatedFields.slice(index * 3, index * 3 + 4).map((field) => {
        return {
          key: field,
          label: titleCase(field.replace(/([A-Z])/g, '-$1').toLowerCase()),
          required: (index + field.length) % 2 === 0
        };
      })
    };
  });

  const gridColumns = generatedFields.slice(0, 12).map((field, index) => {
    return {
      key: field,
      label: titleCase(field.replace(/([A-Z])/g, '-$1').toLowerCase()),
      width: 120 + index * 10,
      pinned: index < 2,
      sortable: index % 2 === 0
    };
  });

  const integrationChecks = [
    { name: 'Latency simulation', query: '?latency=500', enabled: true },
    { name: 'Failure simulation', query: '?fail=1', enabled: true },
    { name: 'Resource adapter', query: 'ngResource', enabled: feature.usesResource },
    { name: 'Nested modal', query: 'uibModal', enabled: feature.usesModal }
  ];

  return {
    metadata: {
      domainKey: domain.key,
      featureKey: feature.key,
      uiVariant: feature.uiVariant,
      serviceStyle: feature.serviceStyle,
      routeDepth: feature.routeDepth,
      usesModal: feature.usesModal,
      usesResource: feature.usesResource,
      complexityScore: feature.complexityScore
    },
    treeNodes,
    calendarEvents,
    reportDefinitions,
    importBatches,
    auditTrail,
    workflowLanes,
    permissionMatrix,
    wizardSteps,
    gridColumns,
    integrationChecks
  };
}

function buildFixtures(registry) {
  const records = {};
  const complexityModels = {};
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

      complexityModels[key] = buildComplexityModel(domain, feature, records[key], domainIndex, featureIndex);
    });
  });

  return {
    registry,
    records,
    complexityModels,
    dashboard: {
      metrics: [
        { label: 'Domains', value: registry.metrics.domainCount, hint: 'enterprise areas' },
        { label: 'Features', value: registry.metrics.featureCount, hint: 'legacy workspaces' },
        { label: 'Mock Records', value: Object.keys(records).reduce((sum, key) => sum + records[key].length, 0), hint: 'fixture rows' },
        { label: 'UI Variants', value: uiVariants.length, hint: 'screen patterns' }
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
      writeFile(path.join(featureDir, `${feature.key}.config.js`), configSource(domain, feature));
      writeFile(path.join(featureDir, `${feature.key}.resource.js`), resourceAdapterSource(domain, feature));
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
