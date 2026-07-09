(function defineLegacyRegistry(angular) {
  'use strict';

  angular.module('legacyOps').factory('LegacyRegistry', [
    '$q',
    'LEGACY_REGISTRY',
    function LegacyRegistry($q, LEGACY_REGISTRY) {
      var byDomain = {};
      var byKey = {};

      angular.forEach(LEGACY_REGISTRY.domains, function indexDomain(domain) {
        byDomain[domain.key] = domain;
        angular.forEach(domain.features, function indexFeature(feature) {
          byKey[domain.key + ':' + feature.key] = angular.extend({}, feature, {
            domainKey: domain.key,
            domainName: domain.name
          });
        });
      });

      return {
        all: function all() {
          return angular.copy(LEGACY_REGISTRY.domains);
        },
        metrics: function metrics() {
          return angular.copy(LEGACY_REGISTRY.metrics);
        },
        findDomain: function findDomain(domainKey) {
          return angular.copy(byDomain[domainKey]);
        },
        findFeature: function findFeature(domainKey, featureKey) {
          return angular.copy(byKey[domainKey + ':' + featureKey]);
        },
        resolveFeature: function resolveFeature(domainKey, featureKey) {
          var feature = byKey[domainKey + ':' + featureKey];
          if (!feature) {
            return $q.reject({
              message: 'Unknown legacy feature ' + domainKey + '/' + featureKey
            });
          }
          return $q.when(angular.copy(feature));
        }
      };
    }
  ]);
})(window.angular);
