(function runLegacyOps(angular) {
  'use strict';

  angular.module('legacyOps').run([
    '$rootScope',
    '$state',
    'AuthService',
    'EventBus',
    function startApplication($rootScope, $state, AuthService, EventBus) {
      $rootScope.$on('$stateChangeStart', function guardRoute(event, toState) {
        if (toState.data && toState.data.public) {
          return;
        }

        if (!AuthService.isAuthenticated()) {
          event.preventDefault();
          $state.go('login');
        }
      });

      $rootScope.$on('$stateChangeSuccess', function rememberRoute(event, toState, toParams) {
        EventBus.publish('legacy.route.changed', {
          state: toState.name,
          params: angular.copy(toParams || {}),
          timestamp: new Date().toISOString()
        });
      });
    }
  ]);
})(window.angular);
