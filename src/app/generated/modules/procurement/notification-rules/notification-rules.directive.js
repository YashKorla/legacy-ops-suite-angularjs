(function defineProcurementNotificationRulesPanelDirective(angular) {
  'use strict';

  angular.module('legacyOps').directive('procurementNotificationRulesPanel', [
    '$compile',
    '$timeout',
    'EventBus',
    function ProcurementNotificationRulesPanelDirective($compile, $timeout, EventBus) {
      return {
        restrict: 'E',
        scope: {
          record: '=',
          options: '=?',
          onAction: '&?'
        },
        transclude: true,
        template:
          '<section class="legacy-card generated-card procurement-notification-rules">' +
          '  <header class="generated-card-header">' +
          '    <h4>{{ record.title || "No record selected" }}</h4>' +
          '    <span class="legacy-status legacy-status-{{ record.status }}">{{ record.status || "unknown" }}</span>' +
          '  </header>' +
          '  <div class="generated-card-body">' +
          '    <dl class="dl-horizontal">' +
          '      <dt>Domain</dt><dd>Procurement</dd>' +
          '      <dt>Feature</dt><dd>Notification Rules</dd>' +
          '      <dt>Owner</dt><dd>{{ record.owner || "Vendor Management" }}</dd>' +
          '      <dt>Amount</dt><dd>{{ record.amount | currency }}</dd>' +
          '      <dt>Updated</dt><dd>{{ record.updatedAt | date:"medium" }}</dd>' +
          '    </dl>' +
          '    <div class="legacy-generated-extra"></div>' +
          '    <div ng-transclude></div>' +
          '  </div>' +
          '  <footer>' +
          '    <button type="button" class="btn btn-xs btn-default legacy-generated-action">Mark Review</button>' +
          '  </footer>' +
          '</section>',
        compile: function compileGeneratedPanel(templateElement, templateAttributes) {
          templateElement.addClass('legacy-compile-phase');
          templateElement.attr('data-legacy-directive', 'procurementNotificationRulesPanel');

          return {
            pre: function preLink(scope, element) {
              scope.options = scope.options || {};
              scope.renderState = {
                compiledAt: new Date().toISOString(),
                directive: 'procurementNotificationRulesPanel',
                domain: 'procurement',
                feature: 'notification-rules'
              };
              element.attr('data-domain', scope.renderState.domain);
              element.attr('data-feature', scope.renderState.feature);
            },
            post: function postLink(scope, element, attrs) {
              var pendingRender = null;
              var childScope = null;
              var actionButton = element.find('button');

              function setStatusClass(status) {
                element.attr('data-status', status || 'unknown');
                element.toggleClass('is-approved', status === 'approved');
                element.toggleClass('is-pending', status === 'pending' || status === 'review');
                element.toggleClass('is-closed', status === 'closed');
              }

              function renderAdditionalTemplate() {
                var host = element.find('.legacy-generated-extra');
                host.empty();

                if (childScope) {
                  childScope.$destroy();
                  childScope = null;
                }

                if (scope.options.extraTemplate) {
                  childScope = scope.$new();
                  childScope.record = scope.record;
                  host.append($compile(scope.options.extraTemplate)(childScope));
                }
              }

              function queueRender() {
                if (pendingRender) {
                  $timeout.cancel(pendingRender);
                }
                pendingRender = $timeout(renderAdditionalTemplate, 25);
              }

              actionButton.on('click', function onActionClick() {
                scope.$applyAsync(function applyLegacyAction() {
                  EventBus.publish('procurement.notification-rules.directive.action', {
                    id: scope.record && scope.record.id,
                    status: scope.record && scope.record.status,
                    source: 'procurementNotificationRulesPanel'
                  });

                  if (scope.onAction) {
                    scope.onAction({ record: scope.record, action: 'review' });
                  }
                });
              });

              scope.$watch('record.status', function watchStatus(status) {
                setStatusClass(status);
              });

              scope.$watch('options.extraTemplate', function watchExtraTemplate(newValue, oldValue) {
                if (newValue !== oldValue) {
                  queueRender();
                }
              });

              scope.$watch('record', function watchRecord() {
                queueRender();
              });

              attrs.$observe('mode', function observeMode(mode) {
                element.attr('data-mode', mode || 'readonly');
              });

              scope.$on('$destroy', function destroyDirective() {
                actionButton.off('click');
                if (pendingRender) {
                  $timeout.cancel(pendingRender);
                }
                if (childScope) {
                  childScope.$destroy();
                }
              });
            }
          };
        }
      };
    }
  ]);
})(window.angular);
