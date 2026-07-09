(function defineApiClient(angular) {
  'use strict';

  angular.module('legacyOps').factory('ApiClient', [
    '$http',
    '$q',
    'APP_SETTINGS',
    function ApiClient($http, $q, APP_SETTINGS) {
      function request(method, path, config) {
        var options = angular.extend({}, config || {}, {
          method: method,
          url: APP_SETTINGS.apiBaseUrl + path
        });

        return $http(options).then(function unwrap(response) {
          return response.data;
        }, function normalizeFailure(response) {
          return $q.reject({
            status: response.status,
            message: response.data && response.data.message ? response.data.message : 'Request failed',
            raw: response
          });
        });
      }

      return {
        get: function get(path, config) {
          return request('GET', path, config);
        },
        post: function post(path, data, config) {
          return request('POST', path, angular.extend({}, config || {}, { data: data }));
        },
        put: function put(path, data, config) {
          return request('PUT', path, angular.extend({}, config || {}, { data: data }));
        },
        remove: function remove(path, config) {
          return request('DELETE', path, config);
        }
      };
    }
  ]);
})(window.angular);
