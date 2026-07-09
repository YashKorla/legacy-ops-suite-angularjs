(function defineLoginController(angular) {
  'use strict';

  angular.module('legacyOps').controller('LoginController', [
    '$state',
    'AuthService',
    function LoginController($state, AuthService) {
      var vm = this;

      vm.credentials = {
        username: 'modernizer',
        password: 'password'
      };
      vm.error = null;
      vm.busy = false;

      vm.login = function login() {
        vm.error = null;
        vm.busy = true;

        AuthService.login(vm.credentials).then(function redirect() {
          $state.go('app.dashboard');
        }, function showError(error) {
          vm.error = error.message || 'Login failed.';
        }).finally(function clearBusy() {
          vm.busy = false;
        });
      };
    }
  ]);
})(window.angular);
