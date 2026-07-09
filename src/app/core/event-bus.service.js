(function defineEventBus(angular) {
  'use strict';

  angular.module('legacyOps').factory('EventBus', [
    '$rootScope',
    function EventBus($rootScope) {
      return {
        publish: function publish(name, payload) {
          $rootScope.$emit(name, angular.copy(payload || {}));
        },
        subscribe: function subscribe(scope, name, callback) {
          var unsubscribe = $rootScope.$on(name, callback);
          if (scope && scope.$on) {
            scope.$on('$destroy', unsubscribe);
          }
          return unsubscribe;
        }
      };
    }
  ]);
})(window.angular);
