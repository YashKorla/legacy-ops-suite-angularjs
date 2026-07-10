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
    expect(resolved.uiVariant).toBe('data-grid-drawer');
    expect(resolved.serviceStyle).toBe('http-cached');
    expect(resolved.complexityScore).toBeGreaterThan(50);
  }));

  it('indexes all V2 UI variants in the generated registry', inject(function (LegacyRegistry) {
    var variants = {};

    angular.forEach(LegacyRegistry.all(), function (domain) {
      angular.forEach(domain.features, function (feature) {
        variants[feature.uiVariant] = true;
        expect(feature.routeDepth).toBeGreaterThan(0);
        expect(feature.complexityScore).toBeGreaterThan(0);
        expect(feature.serviceStyle).toBeDefined();
      });
    });

    expect(Object.keys(variants).length).toBe(10);
    expect(variants['multi-step-wizard']).toBe(true);
    expect(variants['kanban-workflow']).toBe(true);
    expect(variants['modal-approval']).toBe(true);
  }));

  it('registers generated routes and resource adapters', inject(function ($rootScope, $state, $injector, LegacyRegistry) {
    var resourceFeature;

    LegacyRegistry.resolveFeature('crm', 'case-management').then(function (feature) {
      resourceFeature = feature;
    });
    $rootScope.$digest();

    expect(resourceFeature.uiVariant).toBe('multi-step-wizard');
    expect(resourceFeature.usesResource).toBe(true);
    expect($injector.has('CrmCaseManagementResourceAdapter')).toBe(true);
    expect($injector.has('CrmCaseManagementRules')).toBe(true);
    expect($state.get('app.generated_crm_case_management_multi_step_wizard')).toBeDefined();
  }));
});
