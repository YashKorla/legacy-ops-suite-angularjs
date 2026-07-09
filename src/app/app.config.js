(function configureLegacyOps(angular) {
  'use strict';

  angular.module('legacyOps').config([
    '$stateProvider',
    '$urlRouterProvider',
    '$httpProvider',
    '$compileProvider',
    function configureRoutes($stateProvider, $urlRouterProvider, $httpProvider, $compileProvider) {
      $compileProvider.debugInfoEnabled(true);
      $httpProvider.interceptors.push('legacyHttpInterceptor');
      $urlRouterProvider.otherwise('/login');

      $stateProvider
        .state('login', {
          url: '/login',
          templateUrl: 'src/app/layout/login.html',
          controller: 'LoginController',
          controllerAs: 'vm',
          data: {
            public: true
          }
        })
        .state('app', {
          abstract: true,
          templateUrl: 'src/app/layout/shell.html',
          controller: 'ShellController',
          controllerAs: 'shell'
        })
        .state('app.dashboard', {
          url: '/dashboard',
          templateUrl: 'src/app/dashboard/dashboard.html',
          controller: 'DashboardController',
          controllerAs: 'vm',
          resolve: {
            dashboard: ['ApiClient', function resolveDashboard(ApiClient) {
              return ApiClient.get('/legacy/dashboard');
            }]
          }
        })
        .state('app.workbench', {
          url: '/workbench/:domain/:feature',
          templateUrl: 'src/app/workbench/workbench.html',
          controller: 'WorkbenchController',
          controllerAs: 'vm',
          resolve: {
            context: ['$stateParams', 'LegacyRegistry', function resolveContext($stateParams, LegacyRegistry) {
              return LegacyRegistry.resolveFeature($stateParams.domain, $stateParams.feature);
            }]
          }
        });
    }
  ]);
})(window.angular);
