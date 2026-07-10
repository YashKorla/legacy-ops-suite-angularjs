(function defineProcurementContractWorkbenchController(angular) {
  'use strict';

  angular.module('legacyOps').controller('ProcurementContractWorkbenchController', [
    '$scope',
    '$rootScope',
    '$q',
    '$filter',
    '$timeout',
    '$uibModal',
    'ProcurementContractWorkbenchLegacyService',
    'ProcurementContractWorkbenchRules',
    'ProcurementContractWorkbenchComplexityMeta',
    'ProcurementContractWorkbenchRuntimeFlags',
    'PermissionService',
    'EventBus',
    function ProcurementContractWorkbenchController($scope, $rootScope, $q, $filter, $timeout, $uibModal, ProcurementContractWorkbenchLegacyService, ProcurementContractWorkbenchRules, ProcurementContractWorkbenchComplexityMeta, ProcurementContractWorkbenchRuntimeFlags, PermissionService, EventBus) {
      var vm = this;
      var pendingSearch = null;
      var unbinders = [];

      vm.domainKey = "procurement";
      vm.domainName = "Procurement";
      vm.featureKey = "contract-workbench";
      vm.featureName = "Contract Workbench";
      vm.ownerGroup = "Vendor Management";
      vm.uiVariant = "permission-matrix";
      vm.serviceStyle = "resource-adapter";
      vm.complexityScore = 149;
      vm.routeDepth = 1;
      vm.legacyRules = ProcurementContractWorkbenchRules.all();
      vm.complexityMeta = ProcurementContractWorkbenchComplexityMeta;
      vm.runtimeFlags = ProcurementContractWorkbenchRuntimeFlags;
      vm.rows = [];
      vm.selectedRows = [];
      vm.activeRecord = null;
      vm.activeTreeNode = null;
      vm.activeWizardStep = 0;
      vm.reportSelection = {
        dimensions: [],
        measures: []
      };
      vm.complexity = {
          treeNodes: [],
          calendarEvents: [],
          reportDefinitions: [],
          importBatches: [],
          auditTrail: [],
          workflowLanes: [],
          permissionMatrix: [],
          wizardSteps: [],
          gridColumns: [],
          integrationChecks: []
        };
      vm.resourcePreview = {
        resourceEnabled: false,
        items: []
      };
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
        return $q.all([
          ProcurementContractWorkbenchLegacyService.list(vm.query),
          ProcurementContractWorkbenchLegacyService.complexityModel(vm.query),
          ProcurementContractWorkbenchLegacyService.resourcePreview(vm.query)
        ]).then(function assignRows(results) {
          var response = results[0];
          vm.complexity = results[1] || {
          treeNodes: [],
          calendarEvents: [],
          reportDefinitions: [],
          importBatches: [],
          auditTrail: [],
          workflowLanes: [],
          permissionMatrix: [],
          wizardSteps: [],
          gridColumns: [],
          integrationChecks: []
        };
          vm.resourcePreview = results[2] || { resourceEnabled: false, items: [] };
          vm.rows = response.items;
          vm.total = response.total;
          vm.activeRecord = vm.activeRecord || (vm.rows.length ? vm.rows[0] : null);
          vm.activeTreeNode = vm.activeTreeNode || (vm.complexity.treeNodes.length ? vm.complexity.treeNodes[0] : null);
          initializeReportSelection();
          rebuildStatusBuckets(vm.rows);
          vm.lastRefreshedAt = new Date().toISOString();
          EventBus.publish('procurement.contract-workbench.controller.activated', {
            count: vm.rows.length,
            total: vm.total,
            uiVariant: vm.uiVariant,
            serviceStyle: vm.serviceStyle
          });
        }, function handleLoadError(error) {
          vm.error = error.message || 'Unable to load Contract Workbench.';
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
        return ProcurementContractWorkbenchLegacyService.save(record).then(function afterSave(saved) {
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
        return ProcurementContractWorkbenchLegacyService.approve(record).then(function afterApprove(approved) {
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

        return ProcurementContractWorkbenchLegacyService.bulkApply(vm.selectedRows, 'approve').then(function afterBulk(summary) {
          vm.error = null;
          EventBus.publish('procurement.contract-workbench.bulk.completed', summary);
          return vm.activate();
        });
      };

      vm.exportRows = function exportRows() {
        var snapshot = ProcurementContractWorkbenchLegacyService.exportSnapshot(vm.selectedRows.length ? vm.selectedRows : vm.rows);
        vm.lastExportLabel = $filter('date')(snapshot.exportedAt, 'medium');
        EventBus.publish('procurement.contract-workbench.export.created', snapshot);
        return snapshot;
      };

      vm.setWizardStep = function setWizardStep(index) {
        vm.activeWizardStep = Math.max(0, Math.min(index, vm.complexity.wizardSteps.length - 1));
      };

      vm.nextWizardStep = function nextWizardStep() {
        vm.setWizardStep(vm.activeWizardStep + 1);
      };

      vm.previousWizardStep = function previousWizardStep() {
        vm.setWizardStep(vm.activeWizardStep - 1);
      };

      vm.selectTreeNode = function selectTreeNode(node) {
        vm.activeTreeNode = node;
        EventBus.publish('procurement.contract-workbench.tree.selected', node);
      };

      vm.moveCard = function moveCard(record, lane) {
        record.status = lane.status;
        return ProcurementContractWorkbenchLegacyService.transition(record, lane.status).then(function afterMove(updated) {
          vm.activeRecord = updated;
          return vm.activate();
        });
      };

      vm.toggleReportDimension = function toggleReportDimension(dimension) {
        toggleValue(vm.reportSelection.dimensions, dimension);
      };

      vm.toggleReportMeasure = function toggleReportMeasure(measure) {
        toggleValue(vm.reportSelection.measures, measure);
      };

      vm.previewImportBatch = function previewImportBatch(batch) {
        vm.activeImportBatch = batch;
        EventBus.publish('procurement.contract-workbench.import.previewed', batch);
      };

      vm.openApprovalModal = function openApprovalModal(record) {
        vm.activeRecord = record || vm.activeRecord;
        return $uibModal.open({
          animation: true,
          size: 'lg',
          template:
            '<div class="modal-header">' +
            '  <h3 class="modal-title">Nested Approval - Contract Workbench</h3>' +
            '</div>' +
            '<div class="modal-body">' +
            '  <p>Approving {{ modal.record.title }} through a generated nested modal flow.</p>' +
            '  <div class="legacy-modal-backdrop-note">Service style: resource-adapter; variant: permission-matrix</div>' +
            '  <pre>{{ modal.record | json }}</pre>' +
            '</div>' +
            '<div class="modal-footer">' +
            '  <button class="btn btn-default" type="button" ng-click="modal.cancel()">Cancel</button>' +
            '  <button class="btn btn-primary legacy-confirm-approval" type="button" ng-click="modal.approve()">Approve</button>' +
            '</div>',
          controller: ['$uibModalInstance', function GeneratedApprovalModalController($uibModalInstance) {
            var modal = this;
            modal.record = angular.copy(vm.activeRecord);
            modal.cancel = function cancel() {
              $uibModalInstance.dismiss('cancel');
            };
            modal.approve = function approve() {
              $uibModalInstance.close(modal.record);
            };
          }],
          controllerAs: 'modal'
        }).result.then(function approveFromModal(record) {
          return vm.approve(record);
        });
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

      function toggleValue(list, value) {
        var index = list.indexOf(value);
        if (index >= 0) {
          list.splice(index, 1);
        } else {
          list.push(value);
        }
      }

      function initializeReportSelection() {
        if (!vm.reportSelection.dimensions.length && vm.complexity.reportDefinitions.length) {
          vm.reportSelection.dimensions = vm.complexity.reportDefinitions[0].dimensions.slice(0, 2);
          vm.reportSelection.measures = vm.complexity.reportDefinitions[0].measures.slice(0, 2);
        }

        if (!vm.activeImportBatch && vm.complexity.importBatches.length) {
          vm.activeImportBatch = vm.complexity.importBatches[0];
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
        $rootScope.$broadcast('procurement.contract-workbench.selection.changed', {
          ids: rows.map(function mapId(row) { return row.id; }),
          count: rows.length
        });
      }));

      unbinders.push(EventBus.subscribe($scope, 'procurement.contract-workbench.refresh.requested', function onExternalRefresh() {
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
