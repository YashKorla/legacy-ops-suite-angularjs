(function defineRiskLeadRoutingComplexityConfig(angular) {
  'use strict';

  angular.module('legacyOps')
    .constant('RiskLeadRoutingComplexityMeta', {
      "domainKey": "risk",
      "domainName": "Risk Management",
      "featureKey": "lead-routing",
      "featureName": "Lead Routing",
      "ownerGroup": "Enterprise Risk",
      "uiVariant": "kanban-workflow",
      "serviceStyle": "http-cached",
      "routeDepth": 4,
      "usesModal": false,
      "usesResource": false,
      "complexityScore": 123,
      "stateName": "app.generated_risk_lead_routing_kanban_workflow"
})
    .value('RiskLeadRoutingRuntimeFlags', {
      enableNestedRoutes: true,
      enableResourcePreview: false,
      enableModalApproval: false,
      enableLegacyDecorators: true,
      generatedAt: '2026-07-10T00:00:00.000Z'
    })
    .provider('RiskLeadRoutingRules', function RiskLeadRoutingRulesProvider() {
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

      this.$get = ['$filter', function RiskLeadRoutingRulesFactory($filter) {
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
          var base = 123;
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
      'RiskLeadRoutingRulesProvider',
      '$provide',
      '$stateProvider',
      function configureRiskLeadRouting(RiskLeadRoutingRulesProvider, $provide, $stateProvider) {
        RiskLeadRoutingRulesProvider.registerRule({
          id: 'lead-routing-route-depth',
          field: 'routeDepth',
          severity: 'warning',
          message: 'Generated nested route depth 4'
        });

        $provide.decorator('RiskLeadRoutingLegacyService', [
          '$delegate',
          'RiskLeadRoutingComplexityMeta',
          function decorateRiskLeadRoutingLegacyService($delegate, meta) {
            var originalExportSnapshot = $delegate.exportSnapshot;
            $delegate.exportSnapshot = function decoratedExportSnapshot(records) {
              var snapshot = originalExportSnapshot(records);
              snapshot.decoratedBy = 'RiskLeadRoutingRules';
              snapshot.decoratedAt = new Date().toISOString();
              snapshot.complexityMeta = angular.copy(meta);
              return snapshot;
            };
            $delegate.__complexityMeta = angular.copy(meta);
            return $delegate;
          }
        ]);

        $stateProvider.state('app.generated_risk_lead_routing_kanban_workflow', {
          url: '/generated/risk/lead-routing/kanban-workflow',
          templateUrl: 'src/app/generated/modules/risk/lead-routing/lead-routing.html',
          data: {
            generated: true,
            routeDepth: 4,
            uiVariant: 'kanban-workflow',
            serviceStyle: 'http-cached'
          },
          resolve: {
            generatedFeature: ['LegacyRegistry', function resolveGeneratedFeature(LegacyRegistry) {
              return LegacyRegistry.resolveFeature('risk', 'lead-routing');
            }]
          }
        });
      }
    ])
    .run([
      '$rootScope',
      'RiskLeadRoutingRules',
      'RiskLeadRoutingRuntimeFlags',
      function runRiskLeadRouting($rootScope, RiskLeadRoutingRules, RiskLeadRoutingRuntimeFlags) {
        $rootScope.$on('risk.lead-routing.controller.activated', function rememberActivation(event, payload) {
          $rootScope.$broadcast('risk.lead-routing.complexity.observed', {
            payload: payload,
            ruleCount: RiskLeadRoutingRules.all().length,
            flags: angular.copy(RiskLeadRoutingRuntimeFlags)
          });
        });
      }
    ]);
})(window.angular);
