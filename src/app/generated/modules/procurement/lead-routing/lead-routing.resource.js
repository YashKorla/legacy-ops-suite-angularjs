(function defineProcurementLeadRoutingResourceAdapter(angular) {
  'use strict';

  angular.module('legacyOps').factory('ProcurementLeadRoutingResourceAdapter', [
    '$resource',
    '$q',
    'APP_SETTINGS',
    function ProcurementLeadRoutingResourceAdapter($resource, $q, APP_SETTINGS) {
      var endpoint = $resource(APP_SETTINGS.apiBaseUrl + '/:domain/:feature/:id', {
        domain: 'procurement',
        feature: 'lead-routing',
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
          feature: 'lead-routing'
        })));
      }

      function get(id) {
        if (!id) {
          return $q.reject({ message: 'A record id is required for the resource adapter.' });
        }
        return unwrap(endpoint.get({
          domain: 'procurement',
          feature: 'lead-routing',
          id: id
        }));
      }

      function save(record) {
        record = angular.copy(record || {});
        if (record.id) {
          return unwrap(endpoint.update({
            domain: 'procurement',
            feature: 'lead-routing',
            id: record.id
          }, record));
        }

        return unwrap(endpoint.save({
          domain: 'procurement',
          feature: 'lead-routing'
        }, record));
      }

      function approve(record) {
        return unwrap(endpoint.approve({
          domain: 'procurement',
          feature: 'lead-routing',
          id: record.id
        }, record));
      }

      function complexity(query) {
        return unwrap(endpoint.complexity(angular.extend({}, query || {}, {
          domain: 'procurement',
          feature: 'lead-routing'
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
