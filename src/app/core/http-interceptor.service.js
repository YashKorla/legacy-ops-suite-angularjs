(function defineLegacyHttpInterceptor(angular) {
  'use strict';

  angular.module('legacyOps').factory('legacyHttpInterceptor', [
    '$q',
    function legacyHttpInterceptor($q) {
      return {
        request: function request(config) {
          config.headers = config.headers || {};
          config.headers['X-Legacy-Client'] = 'LegacyOps-AngularJS';
          config.headers['X-Requested-With'] = 'XMLHttpRequest';
          return config;
        },
        responseError: function responseError(rejection) {
          return $q.reject(rejection);
        }
      };
    }
  ]);
})(window.angular);
