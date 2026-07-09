(function defineDashboardController(angular) {
  'use strict';

  angular.module('legacyOps').controller('DashboardController', [
    '$scope',
    'dashboard',
    'LegacyRegistry',
    'EventBus',
    function DashboardController($scope, dashboard, LegacyRegistry, EventBus) {
      var vm = this;

      vm.title = 'Operations Dashboard';
      vm.metrics = dashboard.metrics;
      vm.recentActivity = dashboard.recentActivity;
      vm.registryMetrics = LegacyRegistry.metrics();

      vm.refreshStamp = new Date().toISOString();

      $scope.$watch(function watchMetricCount() {
        return vm.metrics ? vm.metrics.length : 0;
      }, function publishMetricCount(count) {
        EventBus.publish('legacy.dashboard.metrics.changed', {
          count: count,
          refreshedAt: vm.refreshStamp
        });
      });
    }
  ]);
})(window.angular);
