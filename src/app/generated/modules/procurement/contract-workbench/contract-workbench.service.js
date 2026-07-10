(function defineProcurementContractWorkbenchLegacyService(angular) {
  'use strict';

  angular.module('legacyOps').factory('ProcurementContractWorkbenchLegacyService', [
    '$q',
    '$timeout',
    '$cacheFactory',
    '$filter',
    'ApiClient',
    'EventBus',
    'ProcurementContractWorkbenchResourceAdapter',
    function ProcurementContractWorkbenchLegacyService($q, $timeout, $cacheFactory, $filter, ApiClient, EventBus, ProcurementContractWorkbenchResourceAdapter) {
      var cache = $cacheFactory.get('ProcurementContractWorkbenchLegacyServiceCache') || $cacheFactory('ProcurementContractWorkbenchLegacyServiceCache');
      var apiPath = '/procurement/contract-workbench';
      var legacyFieldMap = [
        { key: "recordId", label: "Record Id", required: true, locked: true, weight: 1 },
        { key: "externalReference", label: "External Reference", required: false, locked: false, weight: 2 },
        { key: "businessUnit", label: "Business Unit", required: false, locked: false, weight: 3 },
        { key: "region", label: "Region", required: true, locked: false, weight: 4 },
        { key: "market", label: "Market", required: false, locked: false, weight: 5 },
        { key: "priority", label: "Priority", required: false, locked: true, weight: 6 },
        { key: "status", label: "Status", required: true, locked: false, weight: 7 },
        { key: "owner", label: "Owner", required: false, locked: false, weight: 8 },
        { key: "backupOwner", label: "Backup Owner", required: false, locked: false, weight: 9 },
        { key: "requestor", label: "Requestor", required: true, locked: false, weight: 10 },
        { key: "amount", label: "Amount", required: false, locked: true, weight: 11 },
        { key: "currency", label: "Currency", required: false, locked: false, weight: 12 },
        { key: "effectiveDate", label: "Effective Date", required: true, locked: false, weight: 13 },
        { key: "expirationDate", label: "Expiration Date", required: false, locked: false, weight: 14 },
        { key: "riskTier", label: "Risk Tier", required: false, locked: false, weight: 15 },
        { key: "approvalLevel", label: "Approval Level", required: true, locked: true, weight: 16 },
        { key: "lastTouchedBy", label: "Last Touched By", required: false, locked: false, weight: 17 },
        { key: "lastTouchedAt", label: "Last Touched At", required: false, locked: false, weight: 18 },
        { key: "legacyCode", label: "Legacy Code", required: true, locked: false, weight: 19 },
        { key: "sourceSystem", label: "Source System", required: false, locked: false, weight: 20 },
        { key: "migrationBatch", label: "Migration Batch", required: false, locked: true, weight: 21 },
        { key: "qualityScore", label: "Quality Score", required: true, locked: false, weight: 22 },
        { key: "exceptionCount", label: "Exception Count", required: false, locked: false, weight: 23 },
        { key: "commentCount", label: "Comment Count", required: false, locked: false, weight: 24 },
        { key: "attachmentCount", label: "Attachment Count", required: true, locked: false, weight: 25 },
        { key: "slaClock", label: "Sla Clock", required: false, locked: true, weight: 26 }
      ];
      var workflowSteps = [
        { key: "intake", sequence: 1, role: "manager", slaHours: 4 },
        { key: "triage", sequence: 2, role: "analyst", slaHours: 8 },
        { key: "enrichment", sequence: 3, role: "manager", slaHours: 12 },
        { key: "complianceReview", sequence: 4, role: "analyst", slaHours: 16 },
        { key: "managerApproval", sequence: 5, role: "manager", slaHours: 20 },
        { key: "financeApproval", sequence: 6, role: "analyst", slaHours: 24 },
        { key: "legalApproval", sequence: 7, role: "manager", slaHours: 28 },
        { key: "customerNotification", sequence: 8, role: "analyst", slaHours: 32 },
        { key: "fulfillment", sequence: 9, role: "manager", slaHours: 36 },
        { key: "archive", sequence: 10, role: "analyst", slaHours: 40 },
        { key: "reopen", sequence: 11, role: "manager", slaHours: 44 },
        { key: "escalate", sequence: 12, role: "analyst", slaHours: 48 }
      ];
      var defaults = {
        domain: "procurement",
        feature: "contract-workbench",
        ownerGroup: "Vendor Management",
        pageSize: 15,
        currency: 'USD',
        retryLimit: 2,
        staleAfterMinutes: 45,
        auditCode: "PROCUREMENT_CONTRACT_WORKBENCH_001",
        uiVariant: "permission-matrix",
        serviceStyle: "resource-adapter",
        routeDepth: 1,
        usesModal: true,
        usesResource: true,
        complexityScore: 149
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
          service: 'ProcurementContractWorkbenchLegacyService',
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
          EventBus.publish('procurement.contract-workbench.cache.hit', { key: key, query: query });
          return $q.when(clone(cached));
        }

        return ApiClient.get(apiPath, { params: query }).then(function remember(response) {
          var normalized = normalizeList(response);
          cache.put(key, normalized);
          EventBus.publish('procurement.contract-workbench.loaded', {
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

        return ProcurementContractWorkbenchResourceAdapter.list(buildQuery(options)).then(function normalizeResourceList(response) {
          var normalized = normalizeList(response);
          normalized.resourceEnabled = true;
          normalized.style = defaults.serviceStyle;
          return normalized;
        });
      }

      function complexityModel(options) {
        var query = buildQuery(options);
        return ApiClient.get(apiPath + '/complexity', { params: query }).then(function normalizeModel(model) {
          model = angular.extend({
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
        }, model || {});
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
          return {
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
        };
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
            EventBus.publish('procurement.contract-workbench.updated', updated);
            return normalizeRecord(updated);
          });
        }

        return ApiClient.post(apiPath, payload).then(function afterCreate(created) {
          cache.removeAll();
          EventBus.publish('procurement.contract-workbench.created', created);
          return normalizeRecord(created);
        });
      }

      function approve(record) {
        var payload = buildAuditEnvelope(record, 'approve');
        return ApiClient.post(apiPath + '/' + encodeURIComponent(record.id) + '/approve', payload).then(function afterApproval(approved) {
          cache.removeAll();
          EventBus.publish('procurement.contract-workbench.approved', approved);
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
          source: 'ProcurementContractWorkbenchLegacyService',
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
