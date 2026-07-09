(function defineRiskRiskScorecardLabelFilter(angular) {
  'use strict';

  angular.module('legacyOps').filter('riskRiskScorecardLegacyLabel', [
    function RiskRiskScorecardLabelFilter() {
      var statusLabels = {
        open: "Open",
        review: "Review",
        approved: "Approved",
        closed: "Closed",
        draft: "Draft",
        pending: "Pending"
      };
      var modeLabels = {
        short: 'Risk Scorecard',
        long: 'Risk Management - Risk Scorecard',
        audit: 'Enterprise Risk / Risk Scorecard',
        code: 'RISK-RISK-SCORECARD',
        route: 'risk/risk-scorecard'
      };

      function humanize(value) {
        if (value === null || angular.isUndefined(value)) {
          return '';
        }

        return String(value)
          .replace(/[-_]/g, ' ')
          .replace(/([a-z])([A-Z])/g, '$1 $2')
          .replace(/\b\w/g, function capitalize(letter) {
            return letter.toUpperCase();
          });
      }

      function statusLabel(value) {
        return statusLabels[value] || humanize(value);
      }

      function amountBand(value) {
        var amount = Number(value || 0);
        if (amount >= 100000) {
          return 'Strategic';
        }
        if (amount >= 50000) {
          return 'Managed';
        }
        if (amount >= 10000) {
          return 'Standard';
        }
        return 'Low Touch';
      }

      function modeLabel(mode) {
        return modeLabels[mode] || modeLabels.long;
      }

      return function legacyLabel(input, mode) {
        if (mode === 'status') {
          return statusLabel(input);
        }

        if (mode === 'amountBand') {
          return amountBand(input);
        }

        if (mode === 'domain') {
          return 'Risk Management';
        }

        if (mode === 'feature') {
          return 'Risk Scorecard';
        }

        if (mode === 'mode') {
          return modeLabel(input);
        }

        return humanize(input);
      };
    }
  ]);
})(window.angular);
