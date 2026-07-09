(function bootstrapLegacyOps(window, angular) {
  'use strict';

  angular.module('legacyOps', [
    'ngAnimate',
    'ngAria',
    'ngCookies',
    'ngMessages',
    'ngResource',
    'ngSanitize',
    'ui.router',
    'ui.bootstrap',
    'legacyOps.templates'
  ]).constant('APP_SETTINGS', {
    appName: 'LegacyOps Suite',
    buildLabel: 'modernization-sample',
    apiBaseUrl: '/api',
    defaultPageSize: 15,
    auditRetentionDays: 365
  });
})(window, window.angular);
