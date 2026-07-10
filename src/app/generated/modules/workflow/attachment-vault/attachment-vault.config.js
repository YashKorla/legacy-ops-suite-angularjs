(function defineWorkflowAttachmentVaultComplexityConfig(angular) {
  'use strict';

  angular.module('legacyOps')
    .constant('WorkflowAttachmentVaultComplexityMeta', {
      "domainKey": "workflow",
      "domainName": "Workflow Governance",
      "featureKey": "attachment-vault",
      "featureName": "Attachment Vault",
      "ownerGroup": "Process Office",
      "uiVariant": "kanban-workflow",
      "serviceStyle": "http-cached",
      "routeDepth": 1,
      "usesModal": false,
      "usesResource": false,
      "complexityScore": 133,
      "stateName": "app.generated_workflow_attachment_vault_kanban_workflow"
})
    .value('WorkflowAttachmentVaultRuntimeFlags', {
      enableNestedRoutes: false,
      enableResourcePreview: false,
      enableModalApproval: false,
      enableLegacyDecorators: true,
      generatedAt: '2026-07-10T00:00:00.000Z'
    })
    .provider('WorkflowAttachmentVaultRules', function WorkflowAttachmentVaultRulesProvider() {
      var rules = [
          { id: 'recordId-1', field: 'recordId', severity: 'warning', message: 'Record Id legacy validation 1' },
          { id: 'externalReference-2', field: 'externalReference', severity: 'info', message: 'External Reference legacy validation 2' },
          { id: 'businessUnit-3', field: 'businessUnit', severity: 'warning', message: 'Business Unit legacy validation 3' },
          { id: 'region-4', field: 'region', severity: 'info', message: 'Region legacy validation 4' },
          { id: 'market-5', field: 'market', severity: 'warning', message: 'Market legacy validation 5' },
          { id: 'priority-6', field: 'priority', severity: 'info', message: 'Priority legacy validation 6' },
          { id: 'status-7', field: 'status', severity: 'warning', message: 'Status legacy validation 7' },
          { id: 'owner-8', field: 'owner', severity: 'info', message: 'Owner legacy validation 8' },
          { id: 'backupOwner-9', field: 'backupOwner', severity: 'warning', message: 'Backup Owner legacy validation 9' },
          { id: 'requestor-10', field: 'requestor', severity: 'info', message: 'Requestor legacy validation 10' },
          { id: 'amount-11', field: 'amount', severity: 'warning', message: 'Amount legacy validation 11' },
          { id: 'currency-12', field: 'currency', severity: 'info', message: 'Currency legacy validation 12' }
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

      this.$get = ['$filter', function WorkflowAttachmentVaultRulesFactory($filter) {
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
          var base = 133;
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
      'WorkflowAttachmentVaultRulesProvider',
      '$provide',
      '$stateProvider',
      function configureWorkflowAttachmentVault(WorkflowAttachmentVaultRulesProvider, $provide, $stateProvider) {
        WorkflowAttachmentVaultRulesProvider.registerRule({
          id: 'attachment-vault-route-depth',
          field: 'routeDepth',
          severity: 'info',
          message: 'Generated nested route depth 1'
        });

        $provide.decorator('WorkflowAttachmentVaultLegacyService', [
          '$delegate',
          'WorkflowAttachmentVaultComplexityMeta',
          function decorateWorkflowAttachmentVaultLegacyService($delegate, meta) {
            var originalExportSnapshot = $delegate.exportSnapshot;
            $delegate.exportSnapshot = function decoratedExportSnapshot(records) {
              var snapshot = originalExportSnapshot(records);
              snapshot.decoratedBy = 'WorkflowAttachmentVaultRules';
              snapshot.decoratedAt = new Date().toISOString();
              snapshot.complexityMeta = angular.copy(meta);
              return snapshot;
            };
            $delegate.__complexityMeta = angular.copy(meta);
            return $delegate;
          }
        ]);

        $stateProvider.state('app.generated_workflow_attachment_vault_kanban_workflow', {
          url: '/generated/workflow/attachment-vault/kanban-workflow',
          templateUrl: 'src/app/generated/modules/workflow/attachment-vault/attachment-vault.html',
          data: {
            generated: true,
            routeDepth: 1,
            uiVariant: 'kanban-workflow',
            serviceStyle: 'http-cached'
          },
          resolve: {
            generatedFeature: ['LegacyRegistry', function resolveGeneratedFeature(LegacyRegistry) {
              return LegacyRegistry.resolveFeature('workflow', 'attachment-vault');
            }]
          }
        });
      }
    ])
    .run([
      '$rootScope',
      'WorkflowAttachmentVaultRules',
      'WorkflowAttachmentVaultRuntimeFlags',
      function runWorkflowAttachmentVault($rootScope, WorkflowAttachmentVaultRules, WorkflowAttachmentVaultRuntimeFlags) {
        $rootScope.$on('workflow.attachment-vault.controller.activated', function rememberActivation(event, payload) {
          $rootScope.$broadcast('workflow.attachment-vault.complexity.observed', {
            payload: payload,
            ruleCount: WorkflowAttachmentVaultRules.all().length,
            flags: angular.copy(WorkflowAttachmentVaultRuntimeFlags)
          });
        });
      }
    ]);
})(window.angular);
