(function defineProcurementTerritoryPlanningController(angular) {
  'use strict';

  angular.module('legacyOps').controller('ProcurementTerritoryPlanningController', [
    '$scope',
    '$rootScope',
    '$filter',
    '$timeout',
    'ProcurementTerritoryPlanningLegacyService',
    'PermissionService',
    'EventBus',
    function ProcurementTerritoryPlanningController($scope, $rootScope, $filter, $timeout, ProcurementTerritoryPlanningLegacyService, PermissionService, EventBus) {
      var vm = this;
      var pendingSearch = null;
      var unbinders = [];

      vm.domainKey = "procurement";
      vm.domainName = "Procurement";
      vm.featureKey = "territory-planning";
      vm.featureName = "Territory Planning";
      vm.ownerGroup = "Vendor Management";
      vm.rows = [];
      vm.selectedRows = [];
      vm.activeRecord = null;
      vm.error = null;
      vm.busy = false;
      vm.lastRefreshedAt = null;
      vm.query = {
        q: '',
        page: 1,
        pageSize: 15,
        status: 'all',
        includeArchived: false,
        assignedToMe: false,
        sortBy: 'updatedAt',
        sortDirection: 'desc'
      };
      vm.statusBuckets = {
        open: { label: "Open", ordinal: 1, visible: true, count: 0 },
        review: { label: "Review", ordinal: 2, visible: true, count: 0 },
        approved: { label: "Approved", ordinal: 3, visible: true, count: 0 },
        closed: { label: "Closed", ordinal: 4, visible: true, count: 0 },
        draft: { label: "Draft", ordinal: 5, visible: true, count: 0 },
        pending: { label: "Pending", ordinal: 6, visible: true, count: 0 }
      };
      vm.permissions = {
        canRead: PermissionService.can('read'),
        canCreate: PermissionService.can('create'),
        canUpdate: PermissionService.can('update'),
        canDelete: PermissionService.can('delete'),
        canApprove: PermissionService.can('approve'),
        canExport: PermissionService.can('export')
      };

      vm.activate = function activate() {
        vm.busy = true;
        return ProcurementTerritoryPlanningLegacyService.list(vm.query).then(function assignRows(response) {
          vm.rows = response.items;
          vm.total = response.total;
          vm.activeRecord = vm.rows.length ? vm.rows[0] : null;
          rebuildStatusBuckets(vm.rows);
          vm.lastRefreshedAt = new Date().toISOString();
          EventBus.publish('procurement.territory-planning.controller.activated', {
            count: vm.rows.length,
            total: vm.total
          });
        }, function handleLoadError(error) {
          vm.error = error.message || 'Unable to load Territory Planning.';
        }).finally(function clearBusy() {
          vm.busy = false;
        });
      };

      vm.search = function search() {
        if (pendingSearch) {
          $timeout.cancel(pendingSearch);
        }

        pendingSearch = $timeout(function delayedSearch() {
          vm.query.page = 1;
          vm.activate();
        }, 120);
      };

      vm.selectRecord = function selectRecord(record, event) {
        if (event && event.ctrlKey) {
          toggleSelected(record);
          return;
        }
        vm.activeRecord = record;
        vm.selectedRows = record ? [record] : [];
      };

      vm.isSelected = function isSelected(record) {
        return vm.selectedRows.some(function selected(row) {
          return row.id === record.id;
        });
      };

      vm.save = function save(record) {
        vm.busy = true;
        return ProcurementTerritoryPlanningLegacyService.save(record).then(function afterSave(saved) {
          vm.activeRecord = saved;
          return vm.activate();
        }).finally(function clearBusy() {
          vm.busy = false;
        });
      };

      vm.approve = function approve(record) {
        if (!vm.permissions.canApprove) {
          vm.error = 'Approval is not allowed for the current role.';
          return;
        }

        vm.busy = true;
        return ProcurementTerritoryPlanningLegacyService.approve(record).then(function afterApprove(approved) {
          vm.activeRecord = approved;
          return vm.activate();
        }).finally(function clearBusy() {
          vm.busy = false;
        });
      };

      vm.bulkApprove = function bulkApprove() {
        if (!vm.selectedRows.length) {
          vm.error = 'Select records before running a bulk approval.';
          return;
        }

        return ProcurementTerritoryPlanningLegacyService.bulkApply(vm.selectedRows, 'approve').then(function afterBulk(summary) {
          vm.error = null;
          EventBus.publish('procurement.territory-planning.bulk.completed', summary);
          return vm.activate();
        });
      };

      vm.exportRows = function exportRows() {
        var snapshot = ProcurementTerritoryPlanningLegacyService.exportSnapshot(vm.selectedRows.length ? vm.selectedRows : vm.rows);
        vm.lastExportLabel = $filter('date')(snapshot.exportedAt, 'medium');
        EventBus.publish('procurement.territory-planning.export.created', snapshot);
        return snapshot;
      };

      function toggleSelected(record) {
        var existing = vm.selectedRows.filter(function selected(row) {
          return row.id === record.id;
        })[0];

        if (existing) {
          vm.selectedRows = vm.selectedRows.filter(function keep(row) {
            return row.id !== record.id;
          });
        } else {
          vm.selectedRows.push(record);
        }
      }

      function rebuildStatusBuckets(rows) {
        angular.forEach(vm.statusBuckets, function reset(bucket) {
          bucket.count = 0;
        });

        angular.forEach(rows, function count(row) {
          if (vm.statusBuckets[row.status]) {
            vm.statusBuckets[row.status].count += 1;
          }
        });
      }

      unbinders.push($scope.$watch(function watchQueryText() {
        return vm.query.q;
      }, function reactToQuery(newValue, oldValue) {
        if (newValue !== oldValue) {
          vm.search();
        }
      }));

      unbinders.push($scope.$watchCollection(function watchSelectedRows() {
        return vm.selectedRows;
      }, function publishSelection(rows) {
        $rootScope.$broadcast('procurement.territory-planning.selection.changed', {
          ids: rows.map(function mapId(row) { return row.id; }),
          count: rows.length
        });
      }));

      unbinders.push(EventBus.subscribe($scope, 'procurement.territory-planning.refresh.requested', function onExternalRefresh() {
        vm.activate();
      }));

      $scope.$on('$destroy', function destroyController() {
        angular.forEach(unbinders, function unbind(fn) {
          if (angular.isFunction(fn)) {
            fn();
          }
        });
        if (pendingSearch) {
          $timeout.cancel(pendingSearch);
        }
      });

      vm.activate();
    }
  ]);
})(window.angular);
