(function defineAuthService(angular) {
  'use strict';

  angular.module('legacyOps').factory('AuthService', [
    '$cookies',
    '$q',
    'ApiClient',
    function AuthService($cookies, $q, ApiClient) {
      var session = null;

      function restore() {
        var saved = $cookies.getObject('legacyOps.session');
        if (saved && saved.token) {
          session = saved;
        }
      }

      restore();

      return {
        login: function login(credentials) {
          if (!credentials || !credentials.username) {
            return $q.reject({ message: 'Username is required.' });
          }

          return ApiClient.post('/auth/login', credentials).then(function remember(response) {
            session = response;
            $cookies.putObject('legacyOps.session', response);
            return response;
          });
        },
        logout: function logout() {
          session = null;
          $cookies.remove('legacyOps.session');
        },
        isAuthenticated: function isAuthenticated() {
          return !!(session && session.token);
        },
        currentUser: function currentUser() {
          return session ? angular.copy(session.user) : null;
        },
        token: function token() {
          return session ? session.token : null;
        }
      };
    }
  ]);
})(window.angular);
