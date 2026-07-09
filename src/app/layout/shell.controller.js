(function defineShellController(angular) {
  'use strict';

  angular.module('legacyOps').controller('ShellController', [
    '$state',
    'AuthService',
    'LegacyRegistry',
    function ShellController($state, AuthService, LegacyRegistry) {
      var shell = this;

      shell.user = AuthService.currentUser();
      shell.domains = LegacyRegistry.all();
      shell.logout = function logout() {
        AuthService.logout();
        $state.go('login');
      };
    }
  ]);
})(window.angular);
