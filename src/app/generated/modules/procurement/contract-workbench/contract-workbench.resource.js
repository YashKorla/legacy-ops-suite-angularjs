(function defineProcurementContractWorkbenchResourceAdapter(angular) {
  'use strict';

  angular.module('legacyOps').factory('ProcurementContractWorkbenchResourceAdapter', [
    '$resource',
    '$q',
    'APP_SETTINGS',
    function ProcurementContractWorkbenchResourceAdapter($resource, $q, APP_SETTINGS) {
      var endpoint = $resource(APP_SETTINGS.apiBaseUrl + '/:domain/:feature/:id', {
        domain: 'procurement',
        feature: 'contract-workbench',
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
          domain: 'procurement',
          feature: 'contract-workbench'
        })));
      }

      function get(id) {
        if (!id) {
          return $q.reject({ message: 'A record id is required for the resource adapter.' });
        }
        return unwrap(endpoint.get({
          domain: 'procurement',
          feature: 'contract-workbench',
          id: id
        }));
      }

      function save(record) {
        record = angular.copy(record || {});
        if (record.id) {
          return unwrap(endpoint.update({
            domain: 'procurement',
            feature: 'contract-workbench',
            id: record.id
          }, record));
        }

        return unwrap(endpoint.save({
          domain: 'procurement',
          feature: 'contract-workbench'
        }, record));
      }

      function approve(record) {
        return unwrap(endpoint.approve({
          domain: 'procurement',
          feature: 'contract-workbench',
          id: record.id
        }, record));
      }

      function complexity(query) {
        return unwrap(endpoint.complexity(angular.extend({}, query || {}, {
          domain: 'procurement',
          feature: 'contract-workbench'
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
