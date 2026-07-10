(function defineWorkbenchController(angular) {
  'use strict';

  angular.module('legacyOps').controller('WorkbenchController', [
    '$scope',
    '$injector',
    '$timeout',
    'context',
    'PermissionService',
    function WorkbenchController($scope, $injector, $timeout, context, PermissionService) {
      var vm = this;
      var service = $injector.get(context.serviceName);

      vm.context = context;
      vm.templateUrl = context.templateUrl;
      vm.uiVariant = context.uiVariant || 'data-grid-drawer';
      vm.permissions = PermissionService.allowedActions();
      vm.query = {
        q: '',
        page: 1,
        pageSize: 15,
        status: 'all'
      };
      vm.rows = [];
      vm.selected = null;
      vm.loading = false;
      vm.error = null;

      vm.load = function load() {
        vm.loading = true;
        vm.error = null;

        return service.list(vm.query).then(function applyRows(result) {
          vm.rows = result.items;
          vm.total = result.total;
          vm.selected = vm.rows.length ? vm.rows[0] : null;
        }, function showFailure(error) {
          vm.error = error.message || 'Could not load legacy records.';
        }).finally(function stopLoading() {
          vm.loading = false;
        });
      };

      vm.select = function select(row) {
        vm.selected = row;
      };

      vm.approve = function approve(row) {
        if (!PermissionService.can('approve')) {
          vm.error = 'Current role cannot approve records.';
          return;
        }

        service.approve(row).then(function reload() {
          return vm.load();
        });
      };

      var debouncedLoad = null;
      $scope.$watchGroup([
        function watchSearch() { return vm.query.q; },
        function watchStatus() { return vm.query.status; }
      ], function refreshWhenFiltersChange() {
        if (debouncedLoad) {
          $timeout.cancel(debouncedLoad);
        }
        debouncedLoad = $timeout(vm.load, 80);
      });

      vm.load();
    }
  ]);
})(window.angular);
