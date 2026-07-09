(function definePermissionService(angular) {
  'use strict';

  angular.module('legacyOps').factory('PermissionService', [
    'AuthService',
    function PermissionService(AuthService) {
      var roleMatrix = {
        admin: ['read', 'create', 'update', 'delete', 'approve', 'export'],
        manager: ['read', 'create', 'update', 'approve', 'export'],
        analyst: ['read', 'update', 'export'],
        auditor: ['read', 'export']
      };

      function currentRole() {
        var user = AuthService.currentUser();
        return user && user.role ? user.role : 'analyst';
      }

      return {
        can: function can(action) {
          var permissions = roleMatrix[currentRole()] || roleMatrix.analyst;
          return permissions.indexOf(action) >= 0;
        },
        currentRole: currentRole,
        allowedActions: function allowedActions() {
          return angular.copy(roleMatrix[currentRole()] || roleMatrix.analyst);
        }
      };
    }
  ]);
})(window.angular);
