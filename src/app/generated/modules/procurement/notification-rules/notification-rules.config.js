(function defineProcurementNotificationRulesComplexityConfig(angular) {
  'use strict';

  angular.module('legacyOps')
    .constant('ProcurementNotificationRulesComplexityMeta', {
      "domainKey": "procurement",
      "domainName": "Procurement",
      "featureKey": "notification-rules",
      "featureName": "Notification Rules",
      "ownerGroup": "Vendor Management",
      "uiVariant": "report-builder",
      "serviceStyle": "http-cached",
      "routeDepth": 2,
      "usesModal": false,
      "usesResource": false,
      "complexityScore": 167,
      "stateName": "app.generated_procurement_notification_rules_report_builder"
})
    .value('ProcurementNotificationRulesRuntimeFlags', {
      enableNestedRoutes: true,
      enableResourcePreview: false,
      enableModalApproval: false,
      enableLegacyDecorators: true,
      generatedAt: '2026-07-10T00:00:00.000Z'
    })
    .provider('ProcurementNotificationRulesRules', function ProcurementNotificationRulesRulesProvider() {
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

      this.$get = ['$filter', function ProcurementNotificationRulesRulesFactory($filter) {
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
          var base = 167;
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
      'ProcurementNotificationRulesRulesProvider',
      '$provide',
      '$stateProvider',
      function configureProcurementNotificationRules(ProcurementNotificationRulesRulesProvider, $provide, $stateProvider) {
        ProcurementNotificationRulesRulesProvider.registerRule({
          id: 'notification-rules-route-depth',
          field: 'routeDepth',
          severity: 'info',
          message: 'Generated nested route depth 2'
        });

        $provide.decorator('ProcurementNotificationRulesLegacyService', [
          '$delegate',
          'ProcurementNotificationRulesComplexityMeta',
          function decorateProcurementNotificationRulesLegacyService($delegate, meta) {
            var originalExportSnapshot = $delegate.exportSnapshot;
            $delegate.exportSnapshot = function decoratedExportSnapshot(records) {
              var snapshot = originalExportSnapshot(records);
              snapshot.decoratedBy = 'ProcurementNotificationRulesRules';
              snapshot.decoratedAt = new Date().toISOString();
              snapshot.complexityMeta = angular.copy(meta);
              return snapshot;
            };
            $delegate.__complexityMeta = angular.copy(meta);
            return $delegate;
          }
        ]);

        $stateProvider.state('app.generated_procurement_notification_rules_report_builder', {
          url: '/generated/procurement/notification-rules/report-builder',
          templateUrl: 'src/app/generated/modules/procurement/notification-rules/notification-rules.html',
          data: {
            generated: true,
            routeDepth: 2,
            uiVariant: 'report-builder',
            serviceStyle: 'http-cached'
          },
          resolve: {
            generatedFeature: ['LegacyRegistry', function resolveGeneratedFeature(LegacyRegistry) {
              return LegacyRegistry.resolveFeature('procurement', 'notification-rules');
            }]
          }
        });
      }
    ])
    .run([
      '$rootScope',
      'ProcurementNotificationRulesRules',
      'ProcurementNotificationRulesRuntimeFlags',
      function runProcurementNotificationRules($rootScope, ProcurementNotificationRulesRules, ProcurementNotificationRulesRuntimeFlags) {
        $rootScope.$on('procurement.notification-rules.controller.activated', function rememberActivation(event, payload) {
          $rootScope.$broadcast('procurement.notification-rules.complexity.observed', {
            payload: payload,
            ruleCount: ProcurementNotificationRulesRules.all().length,
            flags: angular.copy(ProcurementNotificationRulesRuntimeFlags)
          });
        });
      }
    ]);
})(window.angular);
