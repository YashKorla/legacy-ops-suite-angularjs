describe('LegacyOps AngularJS shell', function () {
  beforeEach(module('legacyOps'));

  it('loads registry metadata generated for modernization testing', inject(function (LegacyRegistry) {
    var metrics = LegacyRegistry.metrics();
    expect(metrics.domainCount).toBeGreaterThan(5);
    expect(metrics.featureCount).toBeGreaterThan(100);
  }));

  it('authenticates against the mock API service contract', inject(function ($httpBackend, AuthService) {
    $httpBackend.expectPOST('/api/auth/login').respond(200, {
      token: 'unit-token',
      user: {
        id: 'USR-1',
        username: 'unit',
        displayName: 'Unit Tester',
        role: 'manager'
      }
    });

    var result;
    AuthService.login({ username: 'unit', password: 'password' }).then(function (session) {
      result = session;
    });

    $httpBackend.flush();

    expect(result.token).toBe('unit-token');
    expect(AuthService.isAuthenticated()).toBe(true);
  }));

  it('resolves the first generated workbench feature', inject(function ($rootScope, LegacyRegistry) {
    var resolved;

    LegacyRegistry.resolveFeature('crm', 'account-profile').then(function (feature) {
      resolved = feature;
    });

    $rootScope.$digest();

    expect(resolved.domainName).toBe('Customer Relationship Management');
    expect(resolved.serviceName).toBe('CrmAccountProfileLegacyService');
  }));
});
