(function defineLegacyRegistryConstant(angular) {
  'use strict';

  angular.module('legacyOps').constant('LEGACY_REGISTRY', {
  "domains": [
    {
      "key": "crm",
      "name": "Customer Relationship Management",
      "owner": "Revenue Operations",
      "features": [
        {
          "key": "account-profile",
          "name": "Account Profile",
          "description": "Account Profile workspace owned by Revenue Operations.",
          "serviceName": "CrmAccountProfileLegacyService",
          "controllerName": "CrmAccountProfileController",
          "templateUrl": "src/app/generated/modules/crm/account-profile/account-profile.html",
          "legacyCode": "CRM_ACCOUNT_PROFILE_001",
          "routeWeight": 1
        },
        {
          "key": "case-management",
          "name": "Case Management",
          "description": "Case Management workspace owned by Revenue Operations.",
          "serviceName": "CrmCaseManagementLegacyService",
          "controllerName": "CrmCaseManagementController",
          "templateUrl": "src/app/generated/modules/crm/case-management/case-management.html",
          "legacyCode": "CRM_CASE_MANAGEMENT_002",
          "routeWeight": 2
        },
        {
          "key": "contact-center",
          "name": "Contact Center",
          "description": "Contact Center workspace owned by Revenue Operations.",
          "serviceName": "CrmContactCenterLegacyService",
          "controllerName": "CrmContactCenterController",
          "templateUrl": "src/app/generated/modules/crm/contact-center/contact-center.html",
          "legacyCode": "CRM_CONTACT_CENTER_003",
          "routeWeight": 3
        },
        {
          "key": "campaign-review",
          "name": "Campaign Review",
          "description": "Campaign Review workspace owned by Revenue Operations.",
          "serviceName": "CrmCampaignReviewLegacyService",
          "controllerName": "CrmCampaignReviewController",
          "templateUrl": "src/app/generated/modules/crm/campaign-review/campaign-review.html",
          "legacyCode": "CRM_CAMPAIGN_REVIEW_004",
          "routeWeight": 4
        },
        {
          "key": "lead-routing",
          "name": "Lead Routing",
          "description": "Lead Routing workspace owned by Revenue Operations.",
          "serviceName": "CrmLeadRoutingLegacyService",
          "controllerName": "CrmLeadRoutingController",
          "templateUrl": "src/app/generated/modules/crm/lead-routing/lead-routing.html",
          "legacyCode": "CRM_LEAD_ROUTING_005",
          "routeWeight": 5
        },
        {
          "key": "territory-planning",
          "name": "Territory Planning",
          "description": "Territory Planning workspace owned by Revenue Operations.",
          "serviceName": "CrmTerritoryPlanningLegacyService",
          "controllerName": "CrmTerritoryPlanningController",
          "templateUrl": "src/app/generated/modules/crm/territory-planning/territory-planning.html",
          "legacyCode": "CRM_TERRITORY_PLANNING_006",
          "routeWeight": 6
        },
        {
          "key": "contract-workbench",
          "name": "Contract Workbench",
          "description": "Contract Workbench workspace owned by Revenue Operations.",
          "serviceName": "CrmContractWorkbenchLegacyService",
          "controllerName": "CrmContractWorkbenchController",
          "templateUrl": "src/app/generated/modules/crm/contract-workbench/contract-workbench.html",
          "legacyCode": "CRM_CONTRACT_WORKBENCH_007",
          "routeWeight": 7
        },
        {
          "key": "risk-scorecard",
          "name": "Risk Scorecard",
          "description": "Risk Scorecard workspace owned by Revenue Operations.",
          "serviceName": "CrmRiskScorecardLegacyService",
          "controllerName": "CrmRiskScorecardController",
          "templateUrl": "src/app/generated/modules/crm/risk-scorecard/risk-scorecard.html",
          "legacyCode": "CRM_RISK_SCORECARD_008",
          "routeWeight": 8
        },
        {
          "key": "renewal-pipeline",
          "name": "Renewal Pipeline",
          "description": "Renewal Pipeline workspace owned by Revenue Operations.",
          "serviceName": "CrmRenewalPipelineLegacyService",
          "controllerName": "CrmRenewalPipelineController",
          "templateUrl": "src/app/generated/modules/crm/renewal-pipeline/renewal-pipeline.html",
          "legacyCode": "CRM_RENEWAL_PIPELINE_009",
          "routeWeight": 9
        },
        {
          "key": "service-calendar",
          "name": "Service Calendar",
          "description": "Service Calendar workspace owned by Revenue Operations.",
          "serviceName": "CrmServiceCalendarLegacyService",
          "controllerName": "CrmServiceCalendarController",
          "templateUrl": "src/app/generated/modules/crm/service-calendar/service-calendar.html",
          "legacyCode": "CRM_SERVICE_CALENDAR_010",
          "routeWeight": 10
        },
        {
          "key": "data-quality",
          "name": "Data Quality",
          "description": "Data Quality workspace owned by Revenue Operations.",
          "serviceName": "CrmDataQualityLegacyService",
          "controllerName": "CrmDataQualityController",
          "templateUrl": "src/app/generated/modules/crm/data-quality/data-quality.html",
          "legacyCode": "CRM_DATA_QUALITY_011",
          "routeWeight": 11
        },
        {
          "key": "interaction-audit",
          "name": "Interaction Audit",
          "description": "Interaction Audit workspace owned by Revenue Operations.",
          "serviceName": "CrmInteractionAuditLegacyService",
          "controllerName": "CrmInteractionAuditController",
          "templateUrl": "src/app/generated/modules/crm/interaction-audit/interaction-audit.html",
          "legacyCode": "CRM_INTERACTION_AUDIT_012",
          "routeWeight": 12
        },
        {
          "key": "quote-desk",
          "name": "Quote Desk",
          "description": "Quote Desk workspace owned by Revenue Operations.",
          "serviceName": "CrmQuoteDeskLegacyService",
          "controllerName": "CrmQuoteDeskController",
          "templateUrl": "src/app/generated/modules/crm/quote-desk/quote-desk.html",
          "legacyCode": "CRM_QUOTE_DESK_013",
          "routeWeight": 13
        },
        {
          "key": "approval-board",
          "name": "Approval Board",
          "description": "Approval Board workspace owned by Revenue Operations.",
          "serviceName": "CrmApprovalBoardLegacyService",
          "controllerName": "CrmApprovalBoardController",
          "templateUrl": "src/app/generated/modules/crm/approval-board/approval-board.html",
          "legacyCode": "CRM_APPROVAL_BOARD_014",
          "routeWeight": 14
        },
        {
          "key": "attachment-vault",
          "name": "Attachment Vault",
          "description": "Attachment Vault workspace owned by Revenue Operations.",
          "serviceName": "CrmAttachmentVaultLegacyService",
          "controllerName": "CrmAttachmentVaultController",
          "templateUrl": "src/app/generated/modules/crm/attachment-vault/attachment-vault.html",
          "legacyCode": "CRM_ATTACHMENT_VAULT_015",
          "routeWeight": 15
        },
        {
          "key": "notification-rules",
          "name": "Notification Rules",
          "description": "Notification Rules workspace owned by Revenue Operations.",
          "serviceName": "CrmNotificationRulesLegacyService",
          "controllerName": "CrmNotificationRulesController",
          "templateUrl": "src/app/generated/modules/crm/notification-rules/notification-rules.html",
          "legacyCode": "CRM_NOTIFICATION_RULES_016",
          "routeWeight": 16
        },
        {
          "key": "sla-monitor",
          "name": "Sla Monitor",
          "description": "Sla Monitor workspace owned by Revenue Operations.",
          "serviceName": "CrmSlaMonitorLegacyService",
          "controllerName": "CrmSlaMonitorController",
          "templateUrl": "src/app/generated/modules/crm/sla-monitor/sla-monitor.html",
          "legacyCode": "CRM_SLA_MONITOR_017",
          "routeWeight": 17
        },
        {
          "key": "exception-queue",
          "name": "Exception Queue",
          "description": "Exception Queue workspace owned by Revenue Operations.",
          "serviceName": "CrmExceptionQueueLegacyService",
          "controllerName": "CrmExceptionQueueController",
          "templateUrl": "src/app/generated/modules/crm/exception-queue/exception-queue.html",
          "legacyCode": "CRM_EXCEPTION_QUEUE_018",
          "routeWeight": 18
        }
      ]
    },
    {
      "key": "orders",
      "name": "Order Fulfillment",
      "owner": "Order Management",
      "features": [
        {
          "key": "account-profile",
          "name": "Account Profile",
          "description": "Account Profile workspace owned by Order Management.",
          "serviceName": "OrdersAccountProfileLegacyService",
          "controllerName": "OrdersAccountProfileController",
          "templateUrl": "src/app/generated/modules/orders/account-profile/account-profile.html",
          "legacyCode": "ORDERS_ACCOUNT_PROFILE_001",
          "routeWeight": 1
        },
        {
          "key": "case-management",
          "name": "Case Management",
          "description": "Case Management workspace owned by Order Management.",
          "serviceName": "OrdersCaseManagementLegacyService",
          "controllerName": "OrdersCaseManagementController",
          "templateUrl": "src/app/generated/modules/orders/case-management/case-management.html",
          "legacyCode": "ORDERS_CASE_MANAGEMENT_002",
          "routeWeight": 2
        },
        {
          "key": "contact-center",
          "name": "Contact Center",
          "description": "Contact Center workspace owned by Order Management.",
          "serviceName": "OrdersContactCenterLegacyService",
          "controllerName": "OrdersContactCenterController",
          "templateUrl": "src/app/generated/modules/orders/contact-center/contact-center.html",
          "legacyCode": "ORDERS_CONTACT_CENTER_003",
          "routeWeight": 3
        },
        {
          "key": "campaign-review",
          "name": "Campaign Review",
          "description": "Campaign Review workspace owned by Order Management.",
          "serviceName": "OrdersCampaignReviewLegacyService",
          "controllerName": "OrdersCampaignReviewController",
          "templateUrl": "src/app/generated/modules/orders/campaign-review/campaign-review.html",
          "legacyCode": "ORDERS_CAMPAIGN_REVIEW_004",
          "routeWeight": 4
        },
        {
          "key": "lead-routing",
          "name": "Lead Routing",
          "description": "Lead Routing workspace owned by Order Management.",
          "serviceName": "OrdersLeadRoutingLegacyService",
          "controllerName": "OrdersLeadRoutingController",
          "templateUrl": "src/app/generated/modules/orders/lead-routing/lead-routing.html",
          "legacyCode": "ORDERS_LEAD_ROUTING_005",
          "routeWeight": 5
        },
        {
          "key": "territory-planning",
          "name": "Territory Planning",
          "description": "Territory Planning workspace owned by Order Management.",
          "serviceName": "OrdersTerritoryPlanningLegacyService",
          "controllerName": "OrdersTerritoryPlanningController",
          "templateUrl": "src/app/generated/modules/orders/territory-planning/territory-planning.html",
          "legacyCode": "ORDERS_TERRITORY_PLANNING_006",
          "routeWeight": 6
        },
        {
          "key": "contract-workbench",
          "name": "Contract Workbench",
          "description": "Contract Workbench workspace owned by Order Management.",
          "serviceName": "OrdersContractWorkbenchLegacyService",
          "controllerName": "OrdersContractWorkbenchController",
          "templateUrl": "src/app/generated/modules/orders/contract-workbench/contract-workbench.html",
          "legacyCode": "ORDERS_CONTRACT_WORKBENCH_007",
          "routeWeight": 7
        },
        {
          "key": "risk-scorecard",
          "name": "Risk Scorecard",
          "description": "Risk Scorecard workspace owned by Order Management.",
          "serviceName": "OrdersRiskScorecardLegacyService",
          "controllerName": "OrdersRiskScorecardController",
          "templateUrl": "src/app/generated/modules/orders/risk-scorecard/risk-scorecard.html",
          "legacyCode": "ORDERS_RISK_SCORECARD_008",
          "routeWeight": 8
        },
        {
          "key": "renewal-pipeline",
          "name": "Renewal Pipeline",
          "description": "Renewal Pipeline workspace owned by Order Management.",
          "serviceName": "OrdersRenewalPipelineLegacyService",
          "controllerName": "OrdersRenewalPipelineController",
          "templateUrl": "src/app/generated/modules/orders/renewal-pipeline/renewal-pipeline.html",
          "legacyCode": "ORDERS_RENEWAL_PIPELINE_009",
          "routeWeight": 9
        },
        {
          "key": "service-calendar",
          "name": "Service Calendar",
          "description": "Service Calendar workspace owned by Order Management.",
          "serviceName": "OrdersServiceCalendarLegacyService",
          "controllerName": "OrdersServiceCalendarController",
          "templateUrl": "src/app/generated/modules/orders/service-calendar/service-calendar.html",
          "legacyCode": "ORDERS_SERVICE_CALENDAR_010",
          "routeWeight": 10
        },
        {
          "key": "data-quality",
          "name": "Data Quality",
          "description": "Data Quality workspace owned by Order Management.",
          "serviceName": "OrdersDataQualityLegacyService",
          "controllerName": "OrdersDataQualityController",
          "templateUrl": "src/app/generated/modules/orders/data-quality/data-quality.html",
          "legacyCode": "ORDERS_DATA_QUALITY_011",
          "routeWeight": 11
        },
        {
          "key": "interaction-audit",
          "name": "Interaction Audit",
          "description": "Interaction Audit workspace owned by Order Management.",
          "serviceName": "OrdersInteractionAuditLegacyService",
          "controllerName": "OrdersInteractionAuditController",
          "templateUrl": "src/app/generated/modules/orders/interaction-audit/interaction-audit.html",
          "legacyCode": "ORDERS_INTERACTION_AUDIT_012",
          "routeWeight": 12
        },
        {
          "key": "quote-desk",
          "name": "Quote Desk",
          "description": "Quote Desk workspace owned by Order Management.",
          "serviceName": "OrdersQuoteDeskLegacyService",
          "controllerName": "OrdersQuoteDeskController",
          "templateUrl": "src/app/generated/modules/orders/quote-desk/quote-desk.html",
          "legacyCode": "ORDERS_QUOTE_DESK_013",
          "routeWeight": 13
        },
        {
          "key": "approval-board",
          "name": "Approval Board",
          "description": "Approval Board workspace owned by Order Management.",
          "serviceName": "OrdersApprovalBoardLegacyService",
          "controllerName": "OrdersApprovalBoardController",
          "templateUrl": "src/app/generated/modules/orders/approval-board/approval-board.html",
          "legacyCode": "ORDERS_APPROVAL_BOARD_014",
          "routeWeight": 14
        },
        {
          "key": "attachment-vault",
          "name": "Attachment Vault",
          "description": "Attachment Vault workspace owned by Order Management.",
          "serviceName": "OrdersAttachmentVaultLegacyService",
          "controllerName": "OrdersAttachmentVaultController",
          "templateUrl": "src/app/generated/modules/orders/attachment-vault/attachment-vault.html",
          "legacyCode": "ORDERS_ATTACHMENT_VAULT_015",
          "routeWeight": 15
        },
        {
          "key": "notification-rules",
          "name": "Notification Rules",
          "description": "Notification Rules workspace owned by Order Management.",
          "serviceName": "OrdersNotificationRulesLegacyService",
          "controllerName": "OrdersNotificationRulesController",
          "templateUrl": "src/app/generated/modules/orders/notification-rules/notification-rules.html",
          "legacyCode": "ORDERS_NOTIFICATION_RULES_016",
          "routeWeight": 16
        },
        {
          "key": "sla-monitor",
          "name": "Sla Monitor",
          "description": "Sla Monitor workspace owned by Order Management.",
          "serviceName": "OrdersSlaMonitorLegacyService",
          "controllerName": "OrdersSlaMonitorController",
          "templateUrl": "src/app/generated/modules/orders/sla-monitor/sla-monitor.html",
          "legacyCode": "ORDERS_SLA_MONITOR_017",
          "routeWeight": 17
        },
        {
          "key": "exception-queue",
          "name": "Exception Queue",
          "description": "Exception Queue workspace owned by Order Management.",
          "serviceName": "OrdersExceptionQueueLegacyService",
          "controllerName": "OrdersExceptionQueueController",
          "templateUrl": "src/app/generated/modules/orders/exception-queue/exception-queue.html",
          "legacyCode": "ORDERS_EXCEPTION_QUEUE_018",
          "routeWeight": 18
        }
      ]
    },
    {
      "key": "inventory",
      "name": "Inventory Control",
      "owner": "Supply Chain",
      "features": [
        {
          "key": "account-profile",
          "name": "Account Profile",
          "description": "Account Profile workspace owned by Supply Chain.",
          "serviceName": "InventoryAccountProfileLegacyService",
          "controllerName": "InventoryAccountProfileController",
          "templateUrl": "src/app/generated/modules/inventory/account-profile/account-profile.html",
          "legacyCode": "INVENTORY_ACCOUNT_PROFILE_001",
          "routeWeight": 1
        },
        {
          "key": "case-management",
          "name": "Case Management",
          "description": "Case Management workspace owned by Supply Chain.",
          "serviceName": "InventoryCaseManagementLegacyService",
          "controllerName": "InventoryCaseManagementController",
          "templateUrl": "src/app/generated/modules/inventory/case-management/case-management.html",
          "legacyCode": "INVENTORY_CASE_MANAGEMENT_002",
          "routeWeight": 2
        },
        {
          "key": "contact-center",
          "name": "Contact Center",
          "description": "Contact Center workspace owned by Supply Chain.",
          "serviceName": "InventoryContactCenterLegacyService",
          "controllerName": "InventoryContactCenterController",
          "templateUrl": "src/app/generated/modules/inventory/contact-center/contact-center.html",
          "legacyCode": "INVENTORY_CONTACT_CENTER_003",
          "routeWeight": 3
        },
        {
          "key": "campaign-review",
          "name": "Campaign Review",
          "description": "Campaign Review workspace owned by Supply Chain.",
          "serviceName": "InventoryCampaignReviewLegacyService",
          "controllerName": "InventoryCampaignReviewController",
          "templateUrl": "src/app/generated/modules/inventory/campaign-review/campaign-review.html",
          "legacyCode": "INVENTORY_CAMPAIGN_REVIEW_004",
          "routeWeight": 4
        },
        {
          "key": "lead-routing",
          "name": "Lead Routing",
          "description": "Lead Routing workspace owned by Supply Chain.",
          "serviceName": "InventoryLeadRoutingLegacyService",
          "controllerName": "InventoryLeadRoutingController",
          "templateUrl": "src/app/generated/modules/inventory/lead-routing/lead-routing.html",
          "legacyCode": "INVENTORY_LEAD_ROUTING_005",
          "routeWeight": 5
        },
        {
          "key": "territory-planning",
          "name": "Territory Planning",
          "description": "Territory Planning workspace owned by Supply Chain.",
          "serviceName": "InventoryTerritoryPlanningLegacyService",
          "controllerName": "InventoryTerritoryPlanningController",
          "templateUrl": "src/app/generated/modules/inventory/territory-planning/territory-planning.html",
          "legacyCode": "INVENTORY_TERRITORY_PLANNING_006",
          "routeWeight": 6
        },
        {
          "key": "contract-workbench",
          "name": "Contract Workbench",
          "description": "Contract Workbench workspace owned by Supply Chain.",
          "serviceName": "InventoryContractWorkbenchLegacyService",
          "controllerName": "InventoryContractWorkbenchController",
          "templateUrl": "src/app/generated/modules/inventory/contract-workbench/contract-workbench.html",
          "legacyCode": "INVENTORY_CONTRACT_WORKBENCH_007",
          "routeWeight": 7
        },
        {
          "key": "risk-scorecard",
          "name": "Risk Scorecard",
          "description": "Risk Scorecard workspace owned by Supply Chain.",
          "serviceName": "InventoryRiskScorecardLegacyService",
          "controllerName": "InventoryRiskScorecardController",
          "templateUrl": "src/app/generated/modules/inventory/risk-scorecard/risk-scorecard.html",
          "legacyCode": "INVENTORY_RISK_SCORECARD_008",
          "routeWeight": 8
        },
        {
          "key": "renewal-pipeline",
          "name": "Renewal Pipeline",
          "description": "Renewal Pipeline workspace owned by Supply Chain.",
          "serviceName": "InventoryRenewalPipelineLegacyService",
          "controllerName": "InventoryRenewalPipelineController",
          "templateUrl": "src/app/generated/modules/inventory/renewal-pipeline/renewal-pipeline.html",
          "legacyCode": "INVENTORY_RENEWAL_PIPELINE_009",
          "routeWeight": 9
        },
        {
          "key": "service-calendar",
          "name": "Service Calendar",
          "description": "Service Calendar workspace owned by Supply Chain.",
          "serviceName": "InventoryServiceCalendarLegacyService",
          "controllerName": "InventoryServiceCalendarController",
          "templateUrl": "src/app/generated/modules/inventory/service-calendar/service-calendar.html",
          "legacyCode": "INVENTORY_SERVICE_CALENDAR_010",
          "routeWeight": 10
        },
        {
          "key": "data-quality",
          "name": "Data Quality",
          "description": "Data Quality workspace owned by Supply Chain.",
          "serviceName": "InventoryDataQualityLegacyService",
          "controllerName": "InventoryDataQualityController",
          "templateUrl": "src/app/generated/modules/inventory/data-quality/data-quality.html",
          "legacyCode": "INVENTORY_DATA_QUALITY_011",
          "routeWeight": 11
        },
        {
          "key": "interaction-audit",
          "name": "Interaction Audit",
          "description": "Interaction Audit workspace owned by Supply Chain.",
          "serviceName": "InventoryInteractionAuditLegacyService",
          "controllerName": "InventoryInteractionAuditController",
          "templateUrl": "src/app/generated/modules/inventory/interaction-audit/interaction-audit.html",
          "legacyCode": "INVENTORY_INTERACTION_AUDIT_012",
          "routeWeight": 12
        },
        {
          "key": "quote-desk",
          "name": "Quote Desk",
          "description": "Quote Desk workspace owned by Supply Chain.",
          "serviceName": "InventoryQuoteDeskLegacyService",
          "controllerName": "InventoryQuoteDeskController",
          "templateUrl": "src/app/generated/modules/inventory/quote-desk/quote-desk.html",
          "legacyCode": "INVENTORY_QUOTE_DESK_013",
          "routeWeight": 13
        },
        {
          "key": "approval-board",
          "name": "Approval Board",
          "description": "Approval Board workspace owned by Supply Chain.",
          "serviceName": "InventoryApprovalBoardLegacyService",
          "controllerName": "InventoryApprovalBoardController",
          "templateUrl": "src/app/generated/modules/inventory/approval-board/approval-board.html",
          "legacyCode": "INVENTORY_APPROVAL_BOARD_014",
          "routeWeight": 14
        },
        {
          "key": "attachment-vault",
          "name": "Attachment Vault",
          "description": "Attachment Vault workspace owned by Supply Chain.",
          "serviceName": "InventoryAttachmentVaultLegacyService",
          "controllerName": "InventoryAttachmentVaultController",
          "templateUrl": "src/app/generated/modules/inventory/attachment-vault/attachment-vault.html",
          "legacyCode": "INVENTORY_ATTACHMENT_VAULT_015",
          "routeWeight": 15
        },
        {
          "key": "notification-rules",
          "name": "Notification Rules",
          "description": "Notification Rules workspace owned by Supply Chain.",
          "serviceName": "InventoryNotificationRulesLegacyService",
          "controllerName": "InventoryNotificationRulesController",
          "templateUrl": "src/app/generated/modules/inventory/notification-rules/notification-rules.html",
          "legacyCode": "INVENTORY_NOTIFICATION_RULES_016",
          "routeWeight": 16
        },
        {
          "key": "sla-monitor",
          "name": "Sla Monitor",
          "description": "Sla Monitor workspace owned by Supply Chain.",
          "serviceName": "InventorySlaMonitorLegacyService",
          "controllerName": "InventorySlaMonitorController",
          "templateUrl": "src/app/generated/modules/inventory/sla-monitor/sla-monitor.html",
          "legacyCode": "INVENTORY_SLA_MONITOR_017",
          "routeWeight": 17
        },
        {
          "key": "exception-queue",
          "name": "Exception Queue",
          "description": "Exception Queue workspace owned by Supply Chain.",
          "serviceName": "InventoryExceptionQueueLegacyService",
          "controllerName": "InventoryExceptionQueueController",
          "templateUrl": "src/app/generated/modules/inventory/exception-queue/exception-queue.html",
          "legacyCode": "INVENTORY_EXCEPTION_QUEUE_018",
          "routeWeight": 18
        }
      ]
    },
    {
      "key": "finance",
      "name": "Finance Operations",
      "owner": "Corporate Finance",
      "features": [
        {
          "key": "account-profile",
          "name": "Account Profile",
          "description": "Account Profile workspace owned by Corporate Finance.",
          "serviceName": "FinanceAccountProfileLegacyService",
          "controllerName": "FinanceAccountProfileController",
          "templateUrl": "src/app/generated/modules/finance/account-profile/account-profile.html",
          "legacyCode": "FINANCE_ACCOUNT_PROFILE_001",
          "routeWeight": 1
        },
        {
          "key": "case-management",
          "name": "Case Management",
          "description": "Case Management workspace owned by Corporate Finance.",
          "serviceName": "FinanceCaseManagementLegacyService",
          "controllerName": "FinanceCaseManagementController",
          "templateUrl": "src/app/generated/modules/finance/case-management/case-management.html",
          "legacyCode": "FINANCE_CASE_MANAGEMENT_002",
          "routeWeight": 2
        },
        {
          "key": "contact-center",
          "name": "Contact Center",
          "description": "Contact Center workspace owned by Corporate Finance.",
          "serviceName": "FinanceContactCenterLegacyService",
          "controllerName": "FinanceContactCenterController",
          "templateUrl": "src/app/generated/modules/finance/contact-center/contact-center.html",
          "legacyCode": "FINANCE_CONTACT_CENTER_003",
          "routeWeight": 3
        },
        {
          "key": "campaign-review",
          "name": "Campaign Review",
          "description": "Campaign Review workspace owned by Corporate Finance.",
          "serviceName": "FinanceCampaignReviewLegacyService",
          "controllerName": "FinanceCampaignReviewController",
          "templateUrl": "src/app/generated/modules/finance/campaign-review/campaign-review.html",
          "legacyCode": "FINANCE_CAMPAIGN_REVIEW_004",
          "routeWeight": 4
        },
        {
          "key": "lead-routing",
          "name": "Lead Routing",
          "description": "Lead Routing workspace owned by Corporate Finance.",
          "serviceName": "FinanceLeadRoutingLegacyService",
          "controllerName": "FinanceLeadRoutingController",
          "templateUrl": "src/app/generated/modules/finance/lead-routing/lead-routing.html",
          "legacyCode": "FINANCE_LEAD_ROUTING_005",
          "routeWeight": 5
        },
        {
          "key": "territory-planning",
          "name": "Territory Planning",
          "description": "Territory Planning workspace owned by Corporate Finance.",
          "serviceName": "FinanceTerritoryPlanningLegacyService",
          "controllerName": "FinanceTerritoryPlanningController",
          "templateUrl": "src/app/generated/modules/finance/territory-planning/territory-planning.html",
          "legacyCode": "FINANCE_TERRITORY_PLANNING_006",
          "routeWeight": 6
        },
        {
          "key": "contract-workbench",
          "name": "Contract Workbench",
          "description": "Contract Workbench workspace owned by Corporate Finance.",
          "serviceName": "FinanceContractWorkbenchLegacyService",
          "controllerName": "FinanceContractWorkbenchController",
          "templateUrl": "src/app/generated/modules/finance/contract-workbench/contract-workbench.html",
          "legacyCode": "FINANCE_CONTRACT_WORKBENCH_007",
          "routeWeight": 7
        },
        {
          "key": "risk-scorecard",
          "name": "Risk Scorecard",
          "description": "Risk Scorecard workspace owned by Corporate Finance.",
          "serviceName": "FinanceRiskScorecardLegacyService",
          "controllerName": "FinanceRiskScorecardController",
          "templateUrl": "src/app/generated/modules/finance/risk-scorecard/risk-scorecard.html",
          "legacyCode": "FINANCE_RISK_SCORECARD_008",
          "routeWeight": 8
        },
        {
          "key": "renewal-pipeline",
          "name": "Renewal Pipeline",
          "description": "Renewal Pipeline workspace owned by Corporate Finance.",
          "serviceName": "FinanceRenewalPipelineLegacyService",
          "controllerName": "FinanceRenewalPipelineController",
          "templateUrl": "src/app/generated/modules/finance/renewal-pipeline/renewal-pipeline.html",
          "legacyCode": "FINANCE_RENEWAL_PIPELINE_009",
          "routeWeight": 9
        },
        {
          "key": "service-calendar",
          "name": "Service Calendar",
          "description": "Service Calendar workspace owned by Corporate Finance.",
          "serviceName": "FinanceServiceCalendarLegacyService",
          "controllerName": "FinanceServiceCalendarController",
          "templateUrl": "src/app/generated/modules/finance/service-calendar/service-calendar.html",
          "legacyCode": "FINANCE_SERVICE_CALENDAR_010",
          "routeWeight": 10
        },
        {
          "key": "data-quality",
          "name": "Data Quality",
          "description": "Data Quality workspace owned by Corporate Finance.",
          "serviceName": "FinanceDataQualityLegacyService",
          "controllerName": "FinanceDataQualityController",
          "templateUrl": "src/app/generated/modules/finance/data-quality/data-quality.html",
          "legacyCode": "FINANCE_DATA_QUALITY_011",
          "routeWeight": 11
        },
        {
          "key": "interaction-audit",
          "name": "Interaction Audit",
          "description": "Interaction Audit workspace owned by Corporate Finance.",
          "serviceName": "FinanceInteractionAuditLegacyService",
          "controllerName": "FinanceInteractionAuditController",
          "templateUrl": "src/app/generated/modules/finance/interaction-audit/interaction-audit.html",
          "legacyCode": "FINANCE_INTERACTION_AUDIT_012",
          "routeWeight": 12
        },
        {
          "key": "quote-desk",
          "name": "Quote Desk",
          "description": "Quote Desk workspace owned by Corporate Finance.",
          "serviceName": "FinanceQuoteDeskLegacyService",
          "controllerName": "FinanceQuoteDeskController",
          "templateUrl": "src/app/generated/modules/finance/quote-desk/quote-desk.html",
          "legacyCode": "FINANCE_QUOTE_DESK_013",
          "routeWeight": 13
        },
        {
          "key": "approval-board",
          "name": "Approval Board",
          "description": "Approval Board workspace owned by Corporate Finance.",
          "serviceName": "FinanceApprovalBoardLegacyService",
          "controllerName": "FinanceApprovalBoardController",
          "templateUrl": "src/app/generated/modules/finance/approval-board/approval-board.html",
          "legacyCode": "FINANCE_APPROVAL_BOARD_014",
          "routeWeight": 14
        },
        {
          "key": "attachment-vault",
          "name": "Attachment Vault",
          "description": "Attachment Vault workspace owned by Corporate Finance.",
          "serviceName": "FinanceAttachmentVaultLegacyService",
          "controllerName": "FinanceAttachmentVaultController",
          "templateUrl": "src/app/generated/modules/finance/attachment-vault/attachment-vault.html",
          "legacyCode": "FINANCE_ATTACHMENT_VAULT_015",
          "routeWeight": 15
        },
        {
          "key": "notification-rules",
          "name": "Notification Rules",
          "description": "Notification Rules workspace owned by Corporate Finance.",
          "serviceName": "FinanceNotificationRulesLegacyService",
          "controllerName": "FinanceNotificationRulesController",
          "templateUrl": "src/app/generated/modules/finance/notification-rules/notification-rules.html",
          "legacyCode": "FINANCE_NOTIFICATION_RULES_016",
          "routeWeight": 16
        },
        {
          "key": "sla-monitor",
          "name": "Sla Monitor",
          "description": "Sla Monitor workspace owned by Corporate Finance.",
          "serviceName": "FinanceSlaMonitorLegacyService",
          "controllerName": "FinanceSlaMonitorController",
          "templateUrl": "src/app/generated/modules/finance/sla-monitor/sla-monitor.html",
          "legacyCode": "FINANCE_SLA_MONITOR_017",
          "routeWeight": 17
        },
        {
          "key": "exception-queue",
          "name": "Exception Queue",
          "description": "Exception Queue workspace owned by Corporate Finance.",
          "serviceName": "FinanceExceptionQueueLegacyService",
          "controllerName": "FinanceExceptionQueueController",
          "templateUrl": "src/app/generated/modules/finance/exception-queue/exception-queue.html",
          "legacyCode": "FINANCE_EXCEPTION_QUEUE_018",
          "routeWeight": 18
        }
      ]
    },
    {
      "key": "hr",
      "name": "Human Resources",
      "owner": "People Operations",
      "features": [
        {
          "key": "account-profile",
          "name": "Account Profile",
          "description": "Account Profile workspace owned by People Operations.",
          "serviceName": "HrAccountProfileLegacyService",
          "controllerName": "HrAccountProfileController",
          "templateUrl": "src/app/generated/modules/hr/account-profile/account-profile.html",
          "legacyCode": "HR_ACCOUNT_PROFILE_001",
          "routeWeight": 1
        },
        {
          "key": "case-management",
          "name": "Case Management",
          "description": "Case Management workspace owned by People Operations.",
          "serviceName": "HrCaseManagementLegacyService",
          "controllerName": "HrCaseManagementController",
          "templateUrl": "src/app/generated/modules/hr/case-management/case-management.html",
          "legacyCode": "HR_CASE_MANAGEMENT_002",
          "routeWeight": 2
        },
        {
          "key": "contact-center",
          "name": "Contact Center",
          "description": "Contact Center workspace owned by People Operations.",
          "serviceName": "HrContactCenterLegacyService",
          "controllerName": "HrContactCenterController",
          "templateUrl": "src/app/generated/modules/hr/contact-center/contact-center.html",
          "legacyCode": "HR_CONTACT_CENTER_003",
          "routeWeight": 3
        },
        {
          "key": "campaign-review",
          "name": "Campaign Review",
          "description": "Campaign Review workspace owned by People Operations.",
          "serviceName": "HrCampaignReviewLegacyService",
          "controllerName": "HrCampaignReviewController",
          "templateUrl": "src/app/generated/modules/hr/campaign-review/campaign-review.html",
          "legacyCode": "HR_CAMPAIGN_REVIEW_004",
          "routeWeight": 4
        },
        {
          "key": "lead-routing",
          "name": "Lead Routing",
          "description": "Lead Routing workspace owned by People Operations.",
          "serviceName": "HrLeadRoutingLegacyService",
          "controllerName": "HrLeadRoutingController",
          "templateUrl": "src/app/generated/modules/hr/lead-routing/lead-routing.html",
          "legacyCode": "HR_LEAD_ROUTING_005",
          "routeWeight": 5
        },
        {
          "key": "territory-planning",
          "name": "Territory Planning",
          "description": "Territory Planning workspace owned by People Operations.",
          "serviceName": "HrTerritoryPlanningLegacyService",
          "controllerName": "HrTerritoryPlanningController",
          "templateUrl": "src/app/generated/modules/hr/territory-planning/territory-planning.html",
          "legacyCode": "HR_TERRITORY_PLANNING_006",
          "routeWeight": 6
        },
        {
          "key": "contract-workbench",
          "name": "Contract Workbench",
          "description": "Contract Workbench workspace owned by People Operations.",
          "serviceName": "HrContractWorkbenchLegacyService",
          "controllerName": "HrContractWorkbenchController",
          "templateUrl": "src/app/generated/modules/hr/contract-workbench/contract-workbench.html",
          "legacyCode": "HR_CONTRACT_WORKBENCH_007",
          "routeWeight": 7
        },
        {
          "key": "risk-scorecard",
          "name": "Risk Scorecard",
          "description": "Risk Scorecard workspace owned by People Operations.",
          "serviceName": "HrRiskScorecardLegacyService",
          "controllerName": "HrRiskScorecardController",
          "templateUrl": "src/app/generated/modules/hr/risk-scorecard/risk-scorecard.html",
          "legacyCode": "HR_RISK_SCORECARD_008",
          "routeWeight": 8
        },
        {
          "key": "renewal-pipeline",
          "name": "Renewal Pipeline",
          "description": "Renewal Pipeline workspace owned by People Operations.",
          "serviceName": "HrRenewalPipelineLegacyService",
          "controllerName": "HrRenewalPipelineController",
          "templateUrl": "src/app/generated/modules/hr/renewal-pipeline/renewal-pipeline.html",
          "legacyCode": "HR_RENEWAL_PIPELINE_009",
          "routeWeight": 9
        },
        {
          "key": "service-calendar",
          "name": "Service Calendar",
          "description": "Service Calendar workspace owned by People Operations.",
          "serviceName": "HrServiceCalendarLegacyService",
          "controllerName": "HrServiceCalendarController",
          "templateUrl": "src/app/generated/modules/hr/service-calendar/service-calendar.html",
          "legacyCode": "HR_SERVICE_CALENDAR_010",
          "routeWeight": 10
        },
        {
          "key": "data-quality",
          "name": "Data Quality",
          "description": "Data Quality workspace owned by People Operations.",
          "serviceName": "HrDataQualityLegacyService",
          "controllerName": "HrDataQualityController",
          "templateUrl": "src/app/generated/modules/hr/data-quality/data-quality.html",
          "legacyCode": "HR_DATA_QUALITY_011",
          "routeWeight": 11
        },
        {
          "key": "interaction-audit",
          "name": "Interaction Audit",
          "description": "Interaction Audit workspace owned by People Operations.",
          "serviceName": "HrInteractionAuditLegacyService",
          "controllerName": "HrInteractionAuditController",
          "templateUrl": "src/app/generated/modules/hr/interaction-audit/interaction-audit.html",
          "legacyCode": "HR_INTERACTION_AUDIT_012",
          "routeWeight": 12
        },
        {
          "key": "quote-desk",
          "name": "Quote Desk",
          "description": "Quote Desk workspace owned by People Operations.",
          "serviceName": "HrQuoteDeskLegacyService",
          "controllerName": "HrQuoteDeskController",
          "templateUrl": "src/app/generated/modules/hr/quote-desk/quote-desk.html",
          "legacyCode": "HR_QUOTE_DESK_013",
          "routeWeight": 13
        },
        {
          "key": "approval-board",
          "name": "Approval Board",
          "description": "Approval Board workspace owned by People Operations.",
          "serviceName": "HrApprovalBoardLegacyService",
          "controllerName": "HrApprovalBoardController",
          "templateUrl": "src/app/generated/modules/hr/approval-board/approval-board.html",
          "legacyCode": "HR_APPROVAL_BOARD_014",
          "routeWeight": 14
        },
        {
          "key": "attachment-vault",
          "name": "Attachment Vault",
          "description": "Attachment Vault workspace owned by People Operations.",
          "serviceName": "HrAttachmentVaultLegacyService",
          "controllerName": "HrAttachmentVaultController",
          "templateUrl": "src/app/generated/modules/hr/attachment-vault/attachment-vault.html",
          "legacyCode": "HR_ATTACHMENT_VAULT_015",
          "routeWeight": 15
        },
        {
          "key": "notification-rules",
          "name": "Notification Rules",
          "description": "Notification Rules workspace owned by People Operations.",
          "serviceName": "HrNotificationRulesLegacyService",
          "controllerName": "HrNotificationRulesController",
          "templateUrl": "src/app/generated/modules/hr/notification-rules/notification-rules.html",
          "legacyCode": "HR_NOTIFICATION_RULES_016",
          "routeWeight": 16
        },
        {
          "key": "sla-monitor",
          "name": "Sla Monitor",
          "description": "Sla Monitor workspace owned by People Operations.",
          "serviceName": "HrSlaMonitorLegacyService",
          "controllerName": "HrSlaMonitorController",
          "templateUrl": "src/app/generated/modules/hr/sla-monitor/sla-monitor.html",
          "legacyCode": "HR_SLA_MONITOR_017",
          "routeWeight": 17
        },
        {
          "key": "exception-queue",
          "name": "Exception Queue",
          "description": "Exception Queue workspace owned by People Operations.",
          "serviceName": "HrExceptionQueueLegacyService",
          "controllerName": "HrExceptionQueueController",
          "templateUrl": "src/app/generated/modules/hr/exception-queue/exception-queue.html",
          "legacyCode": "HR_EXCEPTION_QUEUE_018",
          "routeWeight": 18
        }
      ]
    },
    {
      "key": "reporting",
      "name": "Reporting Analytics",
      "owner": "Business Intelligence",
      "features": [
        {
          "key": "account-profile",
          "name": "Account Profile",
          "description": "Account Profile workspace owned by Business Intelligence.",
          "serviceName": "ReportingAccountProfileLegacyService",
          "controllerName": "ReportingAccountProfileController",
          "templateUrl": "src/app/generated/modules/reporting/account-profile/account-profile.html",
          "legacyCode": "REPORTING_ACCOUNT_PROFILE_001",
          "routeWeight": 1
        },
        {
          "key": "case-management",
          "name": "Case Management",
          "description": "Case Management workspace owned by Business Intelligence.",
          "serviceName": "ReportingCaseManagementLegacyService",
          "controllerName": "ReportingCaseManagementController",
          "templateUrl": "src/app/generated/modules/reporting/case-management/case-management.html",
          "legacyCode": "REPORTING_CASE_MANAGEMENT_002",
          "routeWeight": 2
        },
        {
          "key": "contact-center",
          "name": "Contact Center",
          "description": "Contact Center workspace owned by Business Intelligence.",
          "serviceName": "ReportingContactCenterLegacyService",
          "controllerName": "ReportingContactCenterController",
          "templateUrl": "src/app/generated/modules/reporting/contact-center/contact-center.html",
          "legacyCode": "REPORTING_CONTACT_CENTER_003",
          "routeWeight": 3
        },
        {
          "key": "campaign-review",
          "name": "Campaign Review",
          "description": "Campaign Review workspace owned by Business Intelligence.",
          "serviceName": "ReportingCampaignReviewLegacyService",
          "controllerName": "ReportingCampaignReviewController",
          "templateUrl": "src/app/generated/modules/reporting/campaign-review/campaign-review.html",
          "legacyCode": "REPORTING_CAMPAIGN_REVIEW_004",
          "routeWeight": 4
        },
        {
          "key": "lead-routing",
          "name": "Lead Routing",
          "description": "Lead Routing workspace owned by Business Intelligence.",
          "serviceName": "ReportingLeadRoutingLegacyService",
          "controllerName": "ReportingLeadRoutingController",
          "templateUrl": "src/app/generated/modules/reporting/lead-routing/lead-routing.html",
          "legacyCode": "REPORTING_LEAD_ROUTING_005",
          "routeWeight": 5
        },
        {
          "key": "territory-planning",
          "name": "Territory Planning",
          "description": "Territory Planning workspace owned by Business Intelligence.",
          "serviceName": "ReportingTerritoryPlanningLegacyService",
          "controllerName": "ReportingTerritoryPlanningController",
          "templateUrl": "src/app/generated/modules/reporting/territory-planning/territory-planning.html",
          "legacyCode": "REPORTING_TERRITORY_PLANNING_006",
          "routeWeight": 6
        },
        {
          "key": "contract-workbench",
          "name": "Contract Workbench",
          "description": "Contract Workbench workspace owned by Business Intelligence.",
          "serviceName": "ReportingContractWorkbenchLegacyService",
          "controllerName": "ReportingContractWorkbenchController",
          "templateUrl": "src/app/generated/modules/reporting/contract-workbench/contract-workbench.html",
          "legacyCode": "REPORTING_CONTRACT_WORKBENCH_007",
          "routeWeight": 7
        },
        {
          "key": "risk-scorecard",
          "name": "Risk Scorecard",
          "description": "Risk Scorecard workspace owned by Business Intelligence.",
          "serviceName": "ReportingRiskScorecardLegacyService",
          "controllerName": "ReportingRiskScorecardController",
          "templateUrl": "src/app/generated/modules/reporting/risk-scorecard/risk-scorecard.html",
          "legacyCode": "REPORTING_RISK_SCORECARD_008",
          "routeWeight": 8
        },
        {
          "key": "renewal-pipeline",
          "name": "Renewal Pipeline",
          "description": "Renewal Pipeline workspace owned by Business Intelligence.",
          "serviceName": "ReportingRenewalPipelineLegacyService",
          "controllerName": "ReportingRenewalPipelineController",
          "templateUrl": "src/app/generated/modules/reporting/renewal-pipeline/renewal-pipeline.html",
          "legacyCode": "REPORTING_RENEWAL_PIPELINE_009",
          "routeWeight": 9
        },
        {
          "key": "service-calendar",
          "name": "Service Calendar",
          "description": "Service Calendar workspace owned by Business Intelligence.",
          "serviceName": "ReportingServiceCalendarLegacyService",
          "controllerName": "ReportingServiceCalendarController",
          "templateUrl": "src/app/generated/modules/reporting/service-calendar/service-calendar.html",
          "legacyCode": "REPORTING_SERVICE_CALENDAR_010",
          "routeWeight": 10
        },
        {
          "key": "data-quality",
          "name": "Data Quality",
          "description": "Data Quality workspace owned by Business Intelligence.",
          "serviceName": "ReportingDataQualityLegacyService",
          "controllerName": "ReportingDataQualityController",
          "templateUrl": "src/app/generated/modules/reporting/data-quality/data-quality.html",
          "legacyCode": "REPORTING_DATA_QUALITY_011",
          "routeWeight": 11
        },
        {
          "key": "interaction-audit",
          "name": "Interaction Audit",
          "description": "Interaction Audit workspace owned by Business Intelligence.",
          "serviceName": "ReportingInteractionAuditLegacyService",
          "controllerName": "ReportingInteractionAuditController",
          "templateUrl": "src/app/generated/modules/reporting/interaction-audit/interaction-audit.html",
          "legacyCode": "REPORTING_INTERACTION_AUDIT_012",
          "routeWeight": 12
        },
        {
          "key": "quote-desk",
          "name": "Quote Desk",
          "description": "Quote Desk workspace owned by Business Intelligence.",
          "serviceName": "ReportingQuoteDeskLegacyService",
          "controllerName": "ReportingQuoteDeskController",
          "templateUrl": "src/app/generated/modules/reporting/quote-desk/quote-desk.html",
          "legacyCode": "REPORTING_QUOTE_DESK_013",
          "routeWeight": 13
        },
        {
          "key": "approval-board",
          "name": "Approval Board",
          "description": "Approval Board workspace owned by Business Intelligence.",
          "serviceName": "ReportingApprovalBoardLegacyService",
          "controllerName": "ReportingApprovalBoardController",
          "templateUrl": "src/app/generated/modules/reporting/approval-board/approval-board.html",
          "legacyCode": "REPORTING_APPROVAL_BOARD_014",
          "routeWeight": 14
        },
        {
          "key": "attachment-vault",
          "name": "Attachment Vault",
          "description": "Attachment Vault workspace owned by Business Intelligence.",
          "serviceName": "ReportingAttachmentVaultLegacyService",
          "controllerName": "ReportingAttachmentVaultController",
          "templateUrl": "src/app/generated/modules/reporting/attachment-vault/attachment-vault.html",
          "legacyCode": "REPORTING_ATTACHMENT_VAULT_015",
          "routeWeight": 15
        },
        {
          "key": "notification-rules",
          "name": "Notification Rules",
          "description": "Notification Rules workspace owned by Business Intelligence.",
          "serviceName": "ReportingNotificationRulesLegacyService",
          "controllerName": "ReportingNotificationRulesController",
          "templateUrl": "src/app/generated/modules/reporting/notification-rules/notification-rules.html",
          "legacyCode": "REPORTING_NOTIFICATION_RULES_016",
          "routeWeight": 16
        },
        {
          "key": "sla-monitor",
          "name": "Sla Monitor",
          "description": "Sla Monitor workspace owned by Business Intelligence.",
          "serviceName": "ReportingSlaMonitorLegacyService",
          "controllerName": "ReportingSlaMonitorController",
          "templateUrl": "src/app/generated/modules/reporting/sla-monitor/sla-monitor.html",
          "legacyCode": "REPORTING_SLA_MONITOR_017",
          "routeWeight": 17
        },
        {
          "key": "exception-queue",
          "name": "Exception Queue",
          "description": "Exception Queue workspace owned by Business Intelligence.",
          "serviceName": "ReportingExceptionQueueLegacyService",
          "controllerName": "ReportingExceptionQueueController",
          "templateUrl": "src/app/generated/modules/reporting/exception-queue/exception-queue.html",
          "legacyCode": "REPORTING_EXCEPTION_QUEUE_018",
          "routeWeight": 18
        }
      ]
    },
    {
      "key": "workflow",
      "name": "Workflow Governance",
      "owner": "Process Office",
      "features": [
        {
          "key": "account-profile",
          "name": "Account Profile",
          "description": "Account Profile workspace owned by Process Office.",
          "serviceName": "WorkflowAccountProfileLegacyService",
          "controllerName": "WorkflowAccountProfileController",
          "templateUrl": "src/app/generated/modules/workflow/account-profile/account-profile.html",
          "legacyCode": "WORKFLOW_ACCOUNT_PROFILE_001",
          "routeWeight": 1
        },
        {
          "key": "case-management",
          "name": "Case Management",
          "description": "Case Management workspace owned by Process Office.",
          "serviceName": "WorkflowCaseManagementLegacyService",
          "controllerName": "WorkflowCaseManagementController",
          "templateUrl": "src/app/generated/modules/workflow/case-management/case-management.html",
          "legacyCode": "WORKFLOW_CASE_MANAGEMENT_002",
          "routeWeight": 2
        },
        {
          "key": "contact-center",
          "name": "Contact Center",
          "description": "Contact Center workspace owned by Process Office.",
          "serviceName": "WorkflowContactCenterLegacyService",
          "controllerName": "WorkflowContactCenterController",
          "templateUrl": "src/app/generated/modules/workflow/contact-center/contact-center.html",
          "legacyCode": "WORKFLOW_CONTACT_CENTER_003",
          "routeWeight": 3
        },
        {
          "key": "campaign-review",
          "name": "Campaign Review",
          "description": "Campaign Review workspace owned by Process Office.",
          "serviceName": "WorkflowCampaignReviewLegacyService",
          "controllerName": "WorkflowCampaignReviewController",
          "templateUrl": "src/app/generated/modules/workflow/campaign-review/campaign-review.html",
          "legacyCode": "WORKFLOW_CAMPAIGN_REVIEW_004",
          "routeWeight": 4
        },
        {
          "key": "lead-routing",
          "name": "Lead Routing",
          "description": "Lead Routing workspace owned by Process Office.",
          "serviceName": "WorkflowLeadRoutingLegacyService",
          "controllerName": "WorkflowLeadRoutingController",
          "templateUrl": "src/app/generated/modules/workflow/lead-routing/lead-routing.html",
          "legacyCode": "WORKFLOW_LEAD_ROUTING_005",
          "routeWeight": 5
        },
        {
          "key": "territory-planning",
          "name": "Territory Planning",
          "description": "Territory Planning workspace owned by Process Office.",
          "serviceName": "WorkflowTerritoryPlanningLegacyService",
          "controllerName": "WorkflowTerritoryPlanningController",
          "templateUrl": "src/app/generated/modules/workflow/territory-planning/territory-planning.html",
          "legacyCode": "WORKFLOW_TERRITORY_PLANNING_006",
          "routeWeight": 6
        },
        {
          "key": "contract-workbench",
          "name": "Contract Workbench",
          "description": "Contract Workbench workspace owned by Process Office.",
          "serviceName": "WorkflowContractWorkbenchLegacyService",
          "controllerName": "WorkflowContractWorkbenchController",
          "templateUrl": "src/app/generated/modules/workflow/contract-workbench/contract-workbench.html",
          "legacyCode": "WORKFLOW_CONTRACT_WORKBENCH_007",
          "routeWeight": 7
        },
        {
          "key": "risk-scorecard",
          "name": "Risk Scorecard",
          "description": "Risk Scorecard workspace owned by Process Office.",
          "serviceName": "WorkflowRiskScorecardLegacyService",
          "controllerName": "WorkflowRiskScorecardController",
          "templateUrl": "src/app/generated/modules/workflow/risk-scorecard/risk-scorecard.html",
          "legacyCode": "WORKFLOW_RISK_SCORECARD_008",
          "routeWeight": 8
        },
        {
          "key": "renewal-pipeline",
          "name": "Renewal Pipeline",
          "description": "Renewal Pipeline workspace owned by Process Office.",
          "serviceName": "WorkflowRenewalPipelineLegacyService",
          "controllerName": "WorkflowRenewalPipelineController",
          "templateUrl": "src/app/generated/modules/workflow/renewal-pipeline/renewal-pipeline.html",
          "legacyCode": "WORKFLOW_RENEWAL_PIPELINE_009",
          "routeWeight": 9
        },
        {
          "key": "service-calendar",
          "name": "Service Calendar",
          "description": "Service Calendar workspace owned by Process Office.",
          "serviceName": "WorkflowServiceCalendarLegacyService",
          "controllerName": "WorkflowServiceCalendarController",
          "templateUrl": "src/app/generated/modules/workflow/service-calendar/service-calendar.html",
          "legacyCode": "WORKFLOW_SERVICE_CALENDAR_010",
          "routeWeight": 10
        },
        {
          "key": "data-quality",
          "name": "Data Quality",
          "description": "Data Quality workspace owned by Process Office.",
          "serviceName": "WorkflowDataQualityLegacyService",
          "controllerName": "WorkflowDataQualityController",
          "templateUrl": "src/app/generated/modules/workflow/data-quality/data-quality.html",
          "legacyCode": "WORKFLOW_DATA_QUALITY_011",
          "routeWeight": 11
        },
        {
          "key": "interaction-audit",
          "name": "Interaction Audit",
          "description": "Interaction Audit workspace owned by Process Office.",
          "serviceName": "WorkflowInteractionAuditLegacyService",
          "controllerName": "WorkflowInteractionAuditController",
          "templateUrl": "src/app/generated/modules/workflow/interaction-audit/interaction-audit.html",
          "legacyCode": "WORKFLOW_INTERACTION_AUDIT_012",
          "routeWeight": 12
        },
        {
          "key": "quote-desk",
          "name": "Quote Desk",
          "description": "Quote Desk workspace owned by Process Office.",
          "serviceName": "WorkflowQuoteDeskLegacyService",
          "controllerName": "WorkflowQuoteDeskController",
          "templateUrl": "src/app/generated/modules/workflow/quote-desk/quote-desk.html",
          "legacyCode": "WORKFLOW_QUOTE_DESK_013",
          "routeWeight": 13
        },
        {
          "key": "approval-board",
          "name": "Approval Board",
          "description": "Approval Board workspace owned by Process Office.",
          "serviceName": "WorkflowApprovalBoardLegacyService",
          "controllerName": "WorkflowApprovalBoardController",
          "templateUrl": "src/app/generated/modules/workflow/approval-board/approval-board.html",
          "legacyCode": "WORKFLOW_APPROVAL_BOARD_014",
          "routeWeight": 14
        },
        {
          "key": "attachment-vault",
          "name": "Attachment Vault",
          "description": "Attachment Vault workspace owned by Process Office.",
          "serviceName": "WorkflowAttachmentVaultLegacyService",
          "controllerName": "WorkflowAttachmentVaultController",
          "templateUrl": "src/app/generated/modules/workflow/attachment-vault/attachment-vault.html",
          "legacyCode": "WORKFLOW_ATTACHMENT_VAULT_015",
          "routeWeight": 15
        },
        {
          "key": "notification-rules",
          "name": "Notification Rules",
          "description": "Notification Rules workspace owned by Process Office.",
          "serviceName": "WorkflowNotificationRulesLegacyService",
          "controllerName": "WorkflowNotificationRulesController",
          "templateUrl": "src/app/generated/modules/workflow/notification-rules/notification-rules.html",
          "legacyCode": "WORKFLOW_NOTIFICATION_RULES_016",
          "routeWeight": 16
        },
        {
          "key": "sla-monitor",
          "name": "Sla Monitor",
          "description": "Sla Monitor workspace owned by Process Office.",
          "serviceName": "WorkflowSlaMonitorLegacyService",
          "controllerName": "WorkflowSlaMonitorController",
          "templateUrl": "src/app/generated/modules/workflow/sla-monitor/sla-monitor.html",
          "legacyCode": "WORKFLOW_SLA_MONITOR_017",
          "routeWeight": 17
        },
        {
          "key": "exception-queue",
          "name": "Exception Queue",
          "description": "Exception Queue workspace owned by Process Office.",
          "serviceName": "WorkflowExceptionQueueLegacyService",
          "controllerName": "WorkflowExceptionQueueController",
          "templateUrl": "src/app/generated/modules/workflow/exception-queue/exception-queue.html",
          "legacyCode": "WORKFLOW_EXCEPTION_QUEUE_018",
          "routeWeight": 18
        }
      ]
    },
    {
      "key": "support",
      "name": "Support Desk",
      "owner": "Customer Support",
      "features": [
        {
          "key": "account-profile",
          "name": "Account Profile",
          "description": "Account Profile workspace owned by Customer Support.",
          "serviceName": "SupportAccountProfileLegacyService",
          "controllerName": "SupportAccountProfileController",
          "templateUrl": "src/app/generated/modules/support/account-profile/account-profile.html",
          "legacyCode": "SUPPORT_ACCOUNT_PROFILE_001",
          "routeWeight": 1
        },
        {
          "key": "case-management",
          "name": "Case Management",
          "description": "Case Management workspace owned by Customer Support.",
          "serviceName": "SupportCaseManagementLegacyService",
          "controllerName": "SupportCaseManagementController",
          "templateUrl": "src/app/generated/modules/support/case-management/case-management.html",
          "legacyCode": "SUPPORT_CASE_MANAGEMENT_002",
          "routeWeight": 2
        },
        {
          "key": "contact-center",
          "name": "Contact Center",
          "description": "Contact Center workspace owned by Customer Support.",
          "serviceName": "SupportContactCenterLegacyService",
          "controllerName": "SupportContactCenterController",
          "templateUrl": "src/app/generated/modules/support/contact-center/contact-center.html",
          "legacyCode": "SUPPORT_CONTACT_CENTER_003",
          "routeWeight": 3
        },
        {
          "key": "campaign-review",
          "name": "Campaign Review",
          "description": "Campaign Review workspace owned by Customer Support.",
          "serviceName": "SupportCampaignReviewLegacyService",
          "controllerName": "SupportCampaignReviewController",
          "templateUrl": "src/app/generated/modules/support/campaign-review/campaign-review.html",
          "legacyCode": "SUPPORT_CAMPAIGN_REVIEW_004",
          "routeWeight": 4
        },
        {
          "key": "lead-routing",
          "name": "Lead Routing",
          "description": "Lead Routing workspace owned by Customer Support.",
          "serviceName": "SupportLeadRoutingLegacyService",
          "controllerName": "SupportLeadRoutingController",
          "templateUrl": "src/app/generated/modules/support/lead-routing/lead-routing.html",
          "legacyCode": "SUPPORT_LEAD_ROUTING_005",
          "routeWeight": 5
        },
        {
          "key": "territory-planning",
          "name": "Territory Planning",
          "description": "Territory Planning workspace owned by Customer Support.",
          "serviceName": "SupportTerritoryPlanningLegacyService",
          "controllerName": "SupportTerritoryPlanningController",
          "templateUrl": "src/app/generated/modules/support/territory-planning/territory-planning.html",
          "legacyCode": "SUPPORT_TERRITORY_PLANNING_006",
          "routeWeight": 6
        },
        {
          "key": "contract-workbench",
          "name": "Contract Workbench",
          "description": "Contract Workbench workspace owned by Customer Support.",
          "serviceName": "SupportContractWorkbenchLegacyService",
          "controllerName": "SupportContractWorkbenchController",
          "templateUrl": "src/app/generated/modules/support/contract-workbench/contract-workbench.html",
          "legacyCode": "SUPPORT_CONTRACT_WORKBENCH_007",
          "routeWeight": 7
        },
        {
          "key": "risk-scorecard",
          "name": "Risk Scorecard",
          "description": "Risk Scorecard workspace owned by Customer Support.",
          "serviceName": "SupportRiskScorecardLegacyService",
          "controllerName": "SupportRiskScorecardController",
          "templateUrl": "src/app/generated/modules/support/risk-scorecard/risk-scorecard.html",
          "legacyCode": "SUPPORT_RISK_SCORECARD_008",
          "routeWeight": 8
        },
        {
          "key": "renewal-pipeline",
          "name": "Renewal Pipeline",
          "description": "Renewal Pipeline workspace owned by Customer Support.",
          "serviceName": "SupportRenewalPipelineLegacyService",
          "controllerName": "SupportRenewalPipelineController",
          "templateUrl": "src/app/generated/modules/support/renewal-pipeline/renewal-pipeline.html",
          "legacyCode": "SUPPORT_RENEWAL_PIPELINE_009",
          "routeWeight": 9
        },
        {
          "key": "service-calendar",
          "name": "Service Calendar",
          "description": "Service Calendar workspace owned by Customer Support.",
          "serviceName": "SupportServiceCalendarLegacyService",
          "controllerName": "SupportServiceCalendarController",
          "templateUrl": "src/app/generated/modules/support/service-calendar/service-calendar.html",
          "legacyCode": "SUPPORT_SERVICE_CALENDAR_010",
          "routeWeight": 10
        },
        {
          "key": "data-quality",
          "name": "Data Quality",
          "description": "Data Quality workspace owned by Customer Support.",
          "serviceName": "SupportDataQualityLegacyService",
          "controllerName": "SupportDataQualityController",
          "templateUrl": "src/app/generated/modules/support/data-quality/data-quality.html",
          "legacyCode": "SUPPORT_DATA_QUALITY_011",
          "routeWeight": 11
        },
        {
          "key": "interaction-audit",
          "name": "Interaction Audit",
          "description": "Interaction Audit workspace owned by Customer Support.",
          "serviceName": "SupportInteractionAuditLegacyService",
          "controllerName": "SupportInteractionAuditController",
          "templateUrl": "src/app/generated/modules/support/interaction-audit/interaction-audit.html",
          "legacyCode": "SUPPORT_INTERACTION_AUDIT_012",
          "routeWeight": 12
        },
        {
          "key": "quote-desk",
          "name": "Quote Desk",
          "description": "Quote Desk workspace owned by Customer Support.",
          "serviceName": "SupportQuoteDeskLegacyService",
          "controllerName": "SupportQuoteDeskController",
          "templateUrl": "src/app/generated/modules/support/quote-desk/quote-desk.html",
          "legacyCode": "SUPPORT_QUOTE_DESK_013",
          "routeWeight": 13
        },
        {
          "key": "approval-board",
          "name": "Approval Board",
          "description": "Approval Board workspace owned by Customer Support.",
          "serviceName": "SupportApprovalBoardLegacyService",
          "controllerName": "SupportApprovalBoardController",
          "templateUrl": "src/app/generated/modules/support/approval-board/approval-board.html",
          "legacyCode": "SUPPORT_APPROVAL_BOARD_014",
          "routeWeight": 14
        },
        {
          "key": "attachment-vault",
          "name": "Attachment Vault",
          "description": "Attachment Vault workspace owned by Customer Support.",
          "serviceName": "SupportAttachmentVaultLegacyService",
          "controllerName": "SupportAttachmentVaultController",
          "templateUrl": "src/app/generated/modules/support/attachment-vault/attachment-vault.html",
          "legacyCode": "SUPPORT_ATTACHMENT_VAULT_015",
          "routeWeight": 15
        },
        {
          "key": "notification-rules",
          "name": "Notification Rules",
          "description": "Notification Rules workspace owned by Customer Support.",
          "serviceName": "SupportNotificationRulesLegacyService",
          "controllerName": "SupportNotificationRulesController",
          "templateUrl": "src/app/generated/modules/support/notification-rules/notification-rules.html",
          "legacyCode": "SUPPORT_NOTIFICATION_RULES_016",
          "routeWeight": 16
        },
        {
          "key": "sla-monitor",
          "name": "Sla Monitor",
          "description": "Sla Monitor workspace owned by Customer Support.",
          "serviceName": "SupportSlaMonitorLegacyService",
          "controllerName": "SupportSlaMonitorController",
          "templateUrl": "src/app/generated/modules/support/sla-monitor/sla-monitor.html",
          "legacyCode": "SUPPORT_SLA_MONITOR_017",
          "routeWeight": 17
        },
        {
          "key": "exception-queue",
          "name": "Exception Queue",
          "description": "Exception Queue workspace owned by Customer Support.",
          "serviceName": "SupportExceptionQueueLegacyService",
          "controllerName": "SupportExceptionQueueController",
          "templateUrl": "src/app/generated/modules/support/exception-queue/exception-queue.html",
          "legacyCode": "SUPPORT_EXCEPTION_QUEUE_018",
          "routeWeight": 18
        }
      ]
    },
    {
      "key": "audit",
      "name": "Audit Compliance",
      "owner": "Compliance Office",
      "features": [
        {
          "key": "account-profile",
          "name": "Account Profile",
          "description": "Account Profile workspace owned by Compliance Office.",
          "serviceName": "AuditAccountProfileLegacyService",
          "controllerName": "AuditAccountProfileController",
          "templateUrl": "src/app/generated/modules/audit/account-profile/account-profile.html",
          "legacyCode": "AUDIT_ACCOUNT_PROFILE_001",
          "routeWeight": 1
        },
        {
          "key": "case-management",
          "name": "Case Management",
          "description": "Case Management workspace owned by Compliance Office.",
          "serviceName": "AuditCaseManagementLegacyService",
          "controllerName": "AuditCaseManagementController",
          "templateUrl": "src/app/generated/modules/audit/case-management/case-management.html",
          "legacyCode": "AUDIT_CASE_MANAGEMENT_002",
          "routeWeight": 2
        },
        {
          "key": "contact-center",
          "name": "Contact Center",
          "description": "Contact Center workspace owned by Compliance Office.",
          "serviceName": "AuditContactCenterLegacyService",
          "controllerName": "AuditContactCenterController",
          "templateUrl": "src/app/generated/modules/audit/contact-center/contact-center.html",
          "legacyCode": "AUDIT_CONTACT_CENTER_003",
          "routeWeight": 3
        },
        {
          "key": "campaign-review",
          "name": "Campaign Review",
          "description": "Campaign Review workspace owned by Compliance Office.",
          "serviceName": "AuditCampaignReviewLegacyService",
          "controllerName": "AuditCampaignReviewController",
          "templateUrl": "src/app/generated/modules/audit/campaign-review/campaign-review.html",
          "legacyCode": "AUDIT_CAMPAIGN_REVIEW_004",
          "routeWeight": 4
        },
        {
          "key": "lead-routing",
          "name": "Lead Routing",
          "description": "Lead Routing workspace owned by Compliance Office.",
          "serviceName": "AuditLeadRoutingLegacyService",
          "controllerName": "AuditLeadRoutingController",
          "templateUrl": "src/app/generated/modules/audit/lead-routing/lead-routing.html",
          "legacyCode": "AUDIT_LEAD_ROUTING_005",
          "routeWeight": 5
        },
        {
          "key": "territory-planning",
          "name": "Territory Planning",
          "description": "Territory Planning workspace owned by Compliance Office.",
          "serviceName": "AuditTerritoryPlanningLegacyService",
          "controllerName": "AuditTerritoryPlanningController",
          "templateUrl": "src/app/generated/modules/audit/territory-planning/territory-planning.html",
          "legacyCode": "AUDIT_TERRITORY_PLANNING_006",
          "routeWeight": 6
        },
        {
          "key": "contract-workbench",
          "name": "Contract Workbench",
          "description": "Contract Workbench workspace owned by Compliance Office.",
          "serviceName": "AuditContractWorkbenchLegacyService",
          "controllerName": "AuditContractWorkbenchController",
          "templateUrl": "src/app/generated/modules/audit/contract-workbench/contract-workbench.html",
          "legacyCode": "AUDIT_CONTRACT_WORKBENCH_007",
          "routeWeight": 7
        },
        {
          "key": "risk-scorecard",
          "name": "Risk Scorecard",
          "description": "Risk Scorecard workspace owned by Compliance Office.",
          "serviceName": "AuditRiskScorecardLegacyService",
          "controllerName": "AuditRiskScorecardController",
          "templateUrl": "src/app/generated/modules/audit/risk-scorecard/risk-scorecard.html",
          "legacyCode": "AUDIT_RISK_SCORECARD_008",
          "routeWeight": 8
        },
        {
          "key": "renewal-pipeline",
          "name": "Renewal Pipeline",
          "description": "Renewal Pipeline workspace owned by Compliance Office.",
          "serviceName": "AuditRenewalPipelineLegacyService",
          "controllerName": "AuditRenewalPipelineController",
          "templateUrl": "src/app/generated/modules/audit/renewal-pipeline/renewal-pipeline.html",
          "legacyCode": "AUDIT_RENEWAL_PIPELINE_009",
          "routeWeight": 9
        },
        {
          "key": "service-calendar",
          "name": "Service Calendar",
          "description": "Service Calendar workspace owned by Compliance Office.",
          "serviceName": "AuditServiceCalendarLegacyService",
          "controllerName": "AuditServiceCalendarController",
          "templateUrl": "src/app/generated/modules/audit/service-calendar/service-calendar.html",
          "legacyCode": "AUDIT_SERVICE_CALENDAR_010",
          "routeWeight": 10
        },
        {
          "key": "data-quality",
          "name": "Data Quality",
          "description": "Data Quality workspace owned by Compliance Office.",
          "serviceName": "AuditDataQualityLegacyService",
          "controllerName": "AuditDataQualityController",
          "templateUrl": "src/app/generated/modules/audit/data-quality/data-quality.html",
          "legacyCode": "AUDIT_DATA_QUALITY_011",
          "routeWeight": 11
        },
        {
          "key": "interaction-audit",
          "name": "Interaction Audit",
          "description": "Interaction Audit workspace owned by Compliance Office.",
          "serviceName": "AuditInteractionAuditLegacyService",
          "controllerName": "AuditInteractionAuditController",
          "templateUrl": "src/app/generated/modules/audit/interaction-audit/interaction-audit.html",
          "legacyCode": "AUDIT_INTERACTION_AUDIT_012",
          "routeWeight": 12
        },
        {
          "key": "quote-desk",
          "name": "Quote Desk",
          "description": "Quote Desk workspace owned by Compliance Office.",
          "serviceName": "AuditQuoteDeskLegacyService",
          "controllerName": "AuditQuoteDeskController",
          "templateUrl": "src/app/generated/modules/audit/quote-desk/quote-desk.html",
          "legacyCode": "AUDIT_QUOTE_DESK_013",
          "routeWeight": 13
        },
        {
          "key": "approval-board",
          "name": "Approval Board",
          "description": "Approval Board workspace owned by Compliance Office.",
          "serviceName": "AuditApprovalBoardLegacyService",
          "controllerName": "AuditApprovalBoardController",
          "templateUrl": "src/app/generated/modules/audit/approval-board/approval-board.html",
          "legacyCode": "AUDIT_APPROVAL_BOARD_014",
          "routeWeight": 14
        },
        {
          "key": "attachment-vault",
          "name": "Attachment Vault",
          "description": "Attachment Vault workspace owned by Compliance Office.",
          "serviceName": "AuditAttachmentVaultLegacyService",
          "controllerName": "AuditAttachmentVaultController",
          "templateUrl": "src/app/generated/modules/audit/attachment-vault/attachment-vault.html",
          "legacyCode": "AUDIT_ATTACHMENT_VAULT_015",
          "routeWeight": 15
        },
        {
          "key": "notification-rules",
          "name": "Notification Rules",
          "description": "Notification Rules workspace owned by Compliance Office.",
          "serviceName": "AuditNotificationRulesLegacyService",
          "controllerName": "AuditNotificationRulesController",
          "templateUrl": "src/app/generated/modules/audit/notification-rules/notification-rules.html",
          "legacyCode": "AUDIT_NOTIFICATION_RULES_016",
          "routeWeight": 16
        },
        {
          "key": "sla-monitor",
          "name": "Sla Monitor",
          "description": "Sla Monitor workspace owned by Compliance Office.",
          "serviceName": "AuditSlaMonitorLegacyService",
          "controllerName": "AuditSlaMonitorController",
          "templateUrl": "src/app/generated/modules/audit/sla-monitor/sla-monitor.html",
          "legacyCode": "AUDIT_SLA_MONITOR_017",
          "routeWeight": 17
        },
        {
          "key": "exception-queue",
          "name": "Exception Queue",
          "description": "Exception Queue workspace owned by Compliance Office.",
          "serviceName": "AuditExceptionQueueLegacyService",
          "controllerName": "AuditExceptionQueueController",
          "templateUrl": "src/app/generated/modules/audit/exception-queue/exception-queue.html",
          "legacyCode": "AUDIT_EXCEPTION_QUEUE_018",
          "routeWeight": 18
        }
      ]
    },
    {
      "key": "admin",
      "name": "Administration Console",
      "owner": "Platform Administration",
      "features": [
        {
          "key": "account-profile",
          "name": "Account Profile",
          "description": "Account Profile workspace owned by Platform Administration.",
          "serviceName": "AdminAccountProfileLegacyService",
          "controllerName": "AdminAccountProfileController",
          "templateUrl": "src/app/generated/modules/admin/account-profile/account-profile.html",
          "legacyCode": "ADMIN_ACCOUNT_PROFILE_001",
          "routeWeight": 1
        },
        {
          "key": "case-management",
          "name": "Case Management",
          "description": "Case Management workspace owned by Platform Administration.",
          "serviceName": "AdminCaseManagementLegacyService",
          "controllerName": "AdminCaseManagementController",
          "templateUrl": "src/app/generated/modules/admin/case-management/case-management.html",
          "legacyCode": "ADMIN_CASE_MANAGEMENT_002",
          "routeWeight": 2
        },
        {
          "key": "contact-center",
          "name": "Contact Center",
          "description": "Contact Center workspace owned by Platform Administration.",
          "serviceName": "AdminContactCenterLegacyService",
          "controllerName": "AdminContactCenterController",
          "templateUrl": "src/app/generated/modules/admin/contact-center/contact-center.html",
          "legacyCode": "ADMIN_CONTACT_CENTER_003",
          "routeWeight": 3
        },
        {
          "key": "campaign-review",
          "name": "Campaign Review",
          "description": "Campaign Review workspace owned by Platform Administration.",
          "serviceName": "AdminCampaignReviewLegacyService",
          "controllerName": "AdminCampaignReviewController",
          "templateUrl": "src/app/generated/modules/admin/campaign-review/campaign-review.html",
          "legacyCode": "ADMIN_CAMPAIGN_REVIEW_004",
          "routeWeight": 4
        },
        {
          "key": "lead-routing",
          "name": "Lead Routing",
          "description": "Lead Routing workspace owned by Platform Administration.",
          "serviceName": "AdminLeadRoutingLegacyService",
          "controllerName": "AdminLeadRoutingController",
          "templateUrl": "src/app/generated/modules/admin/lead-routing/lead-routing.html",
          "legacyCode": "ADMIN_LEAD_ROUTING_005",
          "routeWeight": 5
        },
        {
          "key": "territory-planning",
          "name": "Territory Planning",
          "description": "Territory Planning workspace owned by Platform Administration.",
          "serviceName": "AdminTerritoryPlanningLegacyService",
          "controllerName": "AdminTerritoryPlanningController",
          "templateUrl": "src/app/generated/modules/admin/territory-planning/territory-planning.html",
          "legacyCode": "ADMIN_TERRITORY_PLANNING_006",
          "routeWeight": 6
        },
        {
          "key": "contract-workbench",
          "name": "Contract Workbench",
          "description": "Contract Workbench workspace owned by Platform Administration.",
          "serviceName": "AdminContractWorkbenchLegacyService",
          "controllerName": "AdminContractWorkbenchController",
          "templateUrl": "src/app/generated/modules/admin/contract-workbench/contract-workbench.html",
          "legacyCode": "ADMIN_CONTRACT_WORKBENCH_007",
          "routeWeight": 7
        },
        {
          "key": "risk-scorecard",
          "name": "Risk Scorecard",
          "description": "Risk Scorecard workspace owned by Platform Administration.",
          "serviceName": "AdminRiskScorecardLegacyService",
          "controllerName": "AdminRiskScorecardController",
          "templateUrl": "src/app/generated/modules/admin/risk-scorecard/risk-scorecard.html",
          "legacyCode": "ADMIN_RISK_SCORECARD_008",
          "routeWeight": 8
        },
        {
          "key": "renewal-pipeline",
          "name": "Renewal Pipeline",
          "description": "Renewal Pipeline workspace owned by Platform Administration.",
          "serviceName": "AdminRenewalPipelineLegacyService",
          "controllerName": "AdminRenewalPipelineController",
          "templateUrl": "src/app/generated/modules/admin/renewal-pipeline/renewal-pipeline.html",
          "legacyCode": "ADMIN_RENEWAL_PIPELINE_009",
          "routeWeight": 9
        },
        {
          "key": "service-calendar",
          "name": "Service Calendar",
          "description": "Service Calendar workspace owned by Platform Administration.",
          "serviceName": "AdminServiceCalendarLegacyService",
          "controllerName": "AdminServiceCalendarController",
          "templateUrl": "src/app/generated/modules/admin/service-calendar/service-calendar.html",
          "legacyCode": "ADMIN_SERVICE_CALENDAR_010",
          "routeWeight": 10
        },
        {
          "key": "data-quality",
          "name": "Data Quality",
          "description": "Data Quality workspace owned by Platform Administration.",
          "serviceName": "AdminDataQualityLegacyService",
          "controllerName": "AdminDataQualityController",
          "templateUrl": "src/app/generated/modules/admin/data-quality/data-quality.html",
          "legacyCode": "ADMIN_DATA_QUALITY_011",
          "routeWeight": 11
        },
        {
          "key": "interaction-audit",
          "name": "Interaction Audit",
          "description": "Interaction Audit workspace owned by Platform Administration.",
          "serviceName": "AdminInteractionAuditLegacyService",
          "controllerName": "AdminInteractionAuditController",
          "templateUrl": "src/app/generated/modules/admin/interaction-audit/interaction-audit.html",
          "legacyCode": "ADMIN_INTERACTION_AUDIT_012",
          "routeWeight": 12
        },
        {
          "key": "quote-desk",
          "name": "Quote Desk",
          "description": "Quote Desk workspace owned by Platform Administration.",
          "serviceName": "AdminQuoteDeskLegacyService",
          "controllerName": "AdminQuoteDeskController",
          "templateUrl": "src/app/generated/modules/admin/quote-desk/quote-desk.html",
          "legacyCode": "ADMIN_QUOTE_DESK_013",
          "routeWeight": 13
        },
        {
          "key": "approval-board",
          "name": "Approval Board",
          "description": "Approval Board workspace owned by Platform Administration.",
          "serviceName": "AdminApprovalBoardLegacyService",
          "controllerName": "AdminApprovalBoardController",
          "templateUrl": "src/app/generated/modules/admin/approval-board/approval-board.html",
          "legacyCode": "ADMIN_APPROVAL_BOARD_014",
          "routeWeight": 14
        },
        {
          "key": "attachment-vault",
          "name": "Attachment Vault",
          "description": "Attachment Vault workspace owned by Platform Administration.",
          "serviceName": "AdminAttachmentVaultLegacyService",
          "controllerName": "AdminAttachmentVaultController",
          "templateUrl": "src/app/generated/modules/admin/attachment-vault/attachment-vault.html",
          "legacyCode": "ADMIN_ATTACHMENT_VAULT_015",
          "routeWeight": 15
        },
        {
          "key": "notification-rules",
          "name": "Notification Rules",
          "description": "Notification Rules workspace owned by Platform Administration.",
          "serviceName": "AdminNotificationRulesLegacyService",
          "controllerName": "AdminNotificationRulesController",
          "templateUrl": "src/app/generated/modules/admin/notification-rules/notification-rules.html",
          "legacyCode": "ADMIN_NOTIFICATION_RULES_016",
          "routeWeight": 16
        },
        {
          "key": "sla-monitor",
          "name": "Sla Monitor",
          "description": "Sla Monitor workspace owned by Platform Administration.",
          "serviceName": "AdminSlaMonitorLegacyService",
          "controllerName": "AdminSlaMonitorController",
          "templateUrl": "src/app/generated/modules/admin/sla-monitor/sla-monitor.html",
          "legacyCode": "ADMIN_SLA_MONITOR_017",
          "routeWeight": 17
        },
        {
          "key": "exception-queue",
          "name": "Exception Queue",
          "description": "Exception Queue workspace owned by Platform Administration.",
          "serviceName": "AdminExceptionQueueLegacyService",
          "controllerName": "AdminExceptionQueueController",
          "templateUrl": "src/app/generated/modules/admin/exception-queue/exception-queue.html",
          "legacyCode": "ADMIN_EXCEPTION_QUEUE_018",
          "routeWeight": 18
        }
      ]
    },
    {
      "key": "procurement",
      "name": "Procurement",
      "owner": "Vendor Management",
      "features": [
        {
          "key": "account-profile",
          "name": "Account Profile",
          "description": "Account Profile workspace owned by Vendor Management.",
          "serviceName": "ProcurementAccountProfileLegacyService",
          "controllerName": "ProcurementAccountProfileController",
          "templateUrl": "src/app/generated/modules/procurement/account-profile/account-profile.html",
          "legacyCode": "PROCUREMENT_ACCOUNT_PROFILE_001",
          "routeWeight": 1
        },
        {
          "key": "case-management",
          "name": "Case Management",
          "description": "Case Management workspace owned by Vendor Management.",
          "serviceName": "ProcurementCaseManagementLegacyService",
          "controllerName": "ProcurementCaseManagementController",
          "templateUrl": "src/app/generated/modules/procurement/case-management/case-management.html",
          "legacyCode": "PROCUREMENT_CASE_MANAGEMENT_002",
          "routeWeight": 2
        },
        {
          "key": "contact-center",
          "name": "Contact Center",
          "description": "Contact Center workspace owned by Vendor Management.",
          "serviceName": "ProcurementContactCenterLegacyService",
          "controllerName": "ProcurementContactCenterController",
          "templateUrl": "src/app/generated/modules/procurement/contact-center/contact-center.html",
          "legacyCode": "PROCUREMENT_CONTACT_CENTER_003",
          "routeWeight": 3
        },
        {
          "key": "campaign-review",
          "name": "Campaign Review",
          "description": "Campaign Review workspace owned by Vendor Management.",
          "serviceName": "ProcurementCampaignReviewLegacyService",
          "controllerName": "ProcurementCampaignReviewController",
          "templateUrl": "src/app/generated/modules/procurement/campaign-review/campaign-review.html",
          "legacyCode": "PROCUREMENT_CAMPAIGN_REVIEW_004",
          "routeWeight": 4
        },
        {
          "key": "lead-routing",
          "name": "Lead Routing",
          "description": "Lead Routing workspace owned by Vendor Management.",
          "serviceName": "ProcurementLeadRoutingLegacyService",
          "controllerName": "ProcurementLeadRoutingController",
          "templateUrl": "src/app/generated/modules/procurement/lead-routing/lead-routing.html",
          "legacyCode": "PROCUREMENT_LEAD_ROUTING_005",
          "routeWeight": 5
        },
        {
          "key": "territory-planning",
          "name": "Territory Planning",
          "description": "Territory Planning workspace owned by Vendor Management.",
          "serviceName": "ProcurementTerritoryPlanningLegacyService",
          "controllerName": "ProcurementTerritoryPlanningController",
          "templateUrl": "src/app/generated/modules/procurement/territory-planning/territory-planning.html",
          "legacyCode": "PROCUREMENT_TERRITORY_PLANNING_006",
          "routeWeight": 6
        },
        {
          "key": "contract-workbench",
          "name": "Contract Workbench",
          "description": "Contract Workbench workspace owned by Vendor Management.",
          "serviceName": "ProcurementContractWorkbenchLegacyService",
          "controllerName": "ProcurementContractWorkbenchController",
          "templateUrl": "src/app/generated/modules/procurement/contract-workbench/contract-workbench.html",
          "legacyCode": "PROCUREMENT_CONTRACT_WORKBENCH_007",
          "routeWeight": 7
        },
        {
          "key": "risk-scorecard",
          "name": "Risk Scorecard",
          "description": "Risk Scorecard workspace owned by Vendor Management.",
          "serviceName": "ProcurementRiskScorecardLegacyService",
          "controllerName": "ProcurementRiskScorecardController",
          "templateUrl": "src/app/generated/modules/procurement/risk-scorecard/risk-scorecard.html",
          "legacyCode": "PROCUREMENT_RISK_SCORECARD_008",
          "routeWeight": 8
        },
        {
          "key": "renewal-pipeline",
          "name": "Renewal Pipeline",
          "description": "Renewal Pipeline workspace owned by Vendor Management.",
          "serviceName": "ProcurementRenewalPipelineLegacyService",
          "controllerName": "ProcurementRenewalPipelineController",
          "templateUrl": "src/app/generated/modules/procurement/renewal-pipeline/renewal-pipeline.html",
          "legacyCode": "PROCUREMENT_RENEWAL_PIPELINE_009",
          "routeWeight": 9
        },
        {
          "key": "service-calendar",
          "name": "Service Calendar",
          "description": "Service Calendar workspace owned by Vendor Management.",
          "serviceName": "ProcurementServiceCalendarLegacyService",
          "controllerName": "ProcurementServiceCalendarController",
          "templateUrl": "src/app/generated/modules/procurement/service-calendar/service-calendar.html",
          "legacyCode": "PROCUREMENT_SERVICE_CALENDAR_010",
          "routeWeight": 10
        },
        {
          "key": "data-quality",
          "name": "Data Quality",
          "description": "Data Quality workspace owned by Vendor Management.",
          "serviceName": "ProcurementDataQualityLegacyService",
          "controllerName": "ProcurementDataQualityController",
          "templateUrl": "src/app/generated/modules/procurement/data-quality/data-quality.html",
          "legacyCode": "PROCUREMENT_DATA_QUALITY_011",
          "routeWeight": 11
        },
        {
          "key": "interaction-audit",
          "name": "Interaction Audit",
          "description": "Interaction Audit workspace owned by Vendor Management.",
          "serviceName": "ProcurementInteractionAuditLegacyService",
          "controllerName": "ProcurementInteractionAuditController",
          "templateUrl": "src/app/generated/modules/procurement/interaction-audit/interaction-audit.html",
          "legacyCode": "PROCUREMENT_INTERACTION_AUDIT_012",
          "routeWeight": 12
        },
        {
          "key": "quote-desk",
          "name": "Quote Desk",
          "description": "Quote Desk workspace owned by Vendor Management.",
          "serviceName": "ProcurementQuoteDeskLegacyService",
          "controllerName": "ProcurementQuoteDeskController",
          "templateUrl": "src/app/generated/modules/procurement/quote-desk/quote-desk.html",
          "legacyCode": "PROCUREMENT_QUOTE_DESK_013",
          "routeWeight": 13
        },
        {
          "key": "approval-board",
          "name": "Approval Board",
          "description": "Approval Board workspace owned by Vendor Management.",
          "serviceName": "ProcurementApprovalBoardLegacyService",
          "controllerName": "ProcurementApprovalBoardController",
          "templateUrl": "src/app/generated/modules/procurement/approval-board/approval-board.html",
          "legacyCode": "PROCUREMENT_APPROVAL_BOARD_014",
          "routeWeight": 14
        },
        {
          "key": "attachment-vault",
          "name": "Attachment Vault",
          "description": "Attachment Vault workspace owned by Vendor Management.",
          "serviceName": "ProcurementAttachmentVaultLegacyService",
          "controllerName": "ProcurementAttachmentVaultController",
          "templateUrl": "src/app/generated/modules/procurement/attachment-vault/attachment-vault.html",
          "legacyCode": "PROCUREMENT_ATTACHMENT_VAULT_015",
          "routeWeight": 15
        },
        {
          "key": "notification-rules",
          "name": "Notification Rules",
          "description": "Notification Rules workspace owned by Vendor Management.",
          "serviceName": "ProcurementNotificationRulesLegacyService",
          "controllerName": "ProcurementNotificationRulesController",
          "templateUrl": "src/app/generated/modules/procurement/notification-rules/notification-rules.html",
          "legacyCode": "PROCUREMENT_NOTIFICATION_RULES_016",
          "routeWeight": 16
        },
        {
          "key": "sla-monitor",
          "name": "Sla Monitor",
          "description": "Sla Monitor workspace owned by Vendor Management.",
          "serviceName": "ProcurementSlaMonitorLegacyService",
          "controllerName": "ProcurementSlaMonitorController",
          "templateUrl": "src/app/generated/modules/procurement/sla-monitor/sla-monitor.html",
          "legacyCode": "PROCUREMENT_SLA_MONITOR_017",
          "routeWeight": 17
        },
        {
          "key": "exception-queue",
          "name": "Exception Queue",
          "description": "Exception Queue workspace owned by Vendor Management.",
          "serviceName": "ProcurementExceptionQueueLegacyService",
          "controllerName": "ProcurementExceptionQueueController",
          "templateUrl": "src/app/generated/modules/procurement/exception-queue/exception-queue.html",
          "legacyCode": "PROCUREMENT_EXCEPTION_QUEUE_018",
          "routeWeight": 18
        }
      ]
    },
    {
      "key": "risk",
      "name": "Risk Management",
      "owner": "Enterprise Risk",
      "features": [
        {
          "key": "account-profile",
          "name": "Account Profile",
          "description": "Account Profile workspace owned by Enterprise Risk.",
          "serviceName": "RiskAccountProfileLegacyService",
          "controllerName": "RiskAccountProfileController",
          "templateUrl": "src/app/generated/modules/risk/account-profile/account-profile.html",
          "legacyCode": "RISK_ACCOUNT_PROFILE_001",
          "routeWeight": 1
        },
        {
          "key": "case-management",
          "name": "Case Management",
          "description": "Case Management workspace owned by Enterprise Risk.",
          "serviceName": "RiskCaseManagementLegacyService",
          "controllerName": "RiskCaseManagementController",
          "templateUrl": "src/app/generated/modules/risk/case-management/case-management.html",
          "legacyCode": "RISK_CASE_MANAGEMENT_002",
          "routeWeight": 2
        },
        {
          "key": "contact-center",
          "name": "Contact Center",
          "description": "Contact Center workspace owned by Enterprise Risk.",
          "serviceName": "RiskContactCenterLegacyService",
          "controllerName": "RiskContactCenterController",
          "templateUrl": "src/app/generated/modules/risk/contact-center/contact-center.html",
          "legacyCode": "RISK_CONTACT_CENTER_003",
          "routeWeight": 3
        },
        {
          "key": "campaign-review",
          "name": "Campaign Review",
          "description": "Campaign Review workspace owned by Enterprise Risk.",
          "serviceName": "RiskCampaignReviewLegacyService",
          "controllerName": "RiskCampaignReviewController",
          "templateUrl": "src/app/generated/modules/risk/campaign-review/campaign-review.html",
          "legacyCode": "RISK_CAMPAIGN_REVIEW_004",
          "routeWeight": 4
        },
        {
          "key": "lead-routing",
          "name": "Lead Routing",
          "description": "Lead Routing workspace owned by Enterprise Risk.",
          "serviceName": "RiskLeadRoutingLegacyService",
          "controllerName": "RiskLeadRoutingController",
          "templateUrl": "src/app/generated/modules/risk/lead-routing/lead-routing.html",
          "legacyCode": "RISK_LEAD_ROUTING_005",
          "routeWeight": 5
        },
        {
          "key": "territory-planning",
          "name": "Territory Planning",
          "description": "Territory Planning workspace owned by Enterprise Risk.",
          "serviceName": "RiskTerritoryPlanningLegacyService",
          "controllerName": "RiskTerritoryPlanningController",
          "templateUrl": "src/app/generated/modules/risk/territory-planning/territory-planning.html",
          "legacyCode": "RISK_TERRITORY_PLANNING_006",
          "routeWeight": 6
        },
        {
          "key": "contract-workbench",
          "name": "Contract Workbench",
          "description": "Contract Workbench workspace owned by Enterprise Risk.",
          "serviceName": "RiskContractWorkbenchLegacyService",
          "controllerName": "RiskContractWorkbenchController",
          "templateUrl": "src/app/generated/modules/risk/contract-workbench/contract-workbench.html",
          "legacyCode": "RISK_CONTRACT_WORKBENCH_007",
          "routeWeight": 7
        },
        {
          "key": "risk-scorecard",
          "name": "Risk Scorecard",
          "description": "Risk Scorecard workspace owned by Enterprise Risk.",
          "serviceName": "RiskRiskScorecardLegacyService",
          "controllerName": "RiskRiskScorecardController",
          "templateUrl": "src/app/generated/modules/risk/risk-scorecard/risk-scorecard.html",
          "legacyCode": "RISK_RISK_SCORECARD_008",
          "routeWeight": 8
        },
        {
          "key": "renewal-pipeline",
          "name": "Renewal Pipeline",
          "description": "Renewal Pipeline workspace owned by Enterprise Risk.",
          "serviceName": "RiskRenewalPipelineLegacyService",
          "controllerName": "RiskRenewalPipelineController",
          "templateUrl": "src/app/generated/modules/risk/renewal-pipeline/renewal-pipeline.html",
          "legacyCode": "RISK_RENEWAL_PIPELINE_009",
          "routeWeight": 9
        },
        {
          "key": "service-calendar",
          "name": "Service Calendar",
          "description": "Service Calendar workspace owned by Enterprise Risk.",
          "serviceName": "RiskServiceCalendarLegacyService",
          "controllerName": "RiskServiceCalendarController",
          "templateUrl": "src/app/generated/modules/risk/service-calendar/service-calendar.html",
          "legacyCode": "RISK_SERVICE_CALENDAR_010",
          "routeWeight": 10
        },
        {
          "key": "data-quality",
          "name": "Data Quality",
          "description": "Data Quality workspace owned by Enterprise Risk.",
          "serviceName": "RiskDataQualityLegacyService",
          "controllerName": "RiskDataQualityController",
          "templateUrl": "src/app/generated/modules/risk/data-quality/data-quality.html",
          "legacyCode": "RISK_DATA_QUALITY_011",
          "routeWeight": 11
        },
        {
          "key": "interaction-audit",
          "name": "Interaction Audit",
          "description": "Interaction Audit workspace owned by Enterprise Risk.",
          "serviceName": "RiskInteractionAuditLegacyService",
          "controllerName": "RiskInteractionAuditController",
          "templateUrl": "src/app/generated/modules/risk/interaction-audit/interaction-audit.html",
          "legacyCode": "RISK_INTERACTION_AUDIT_012",
          "routeWeight": 12
        },
        {
          "key": "quote-desk",
          "name": "Quote Desk",
          "description": "Quote Desk workspace owned by Enterprise Risk.",
          "serviceName": "RiskQuoteDeskLegacyService",
          "controllerName": "RiskQuoteDeskController",
          "templateUrl": "src/app/generated/modules/risk/quote-desk/quote-desk.html",
          "legacyCode": "RISK_QUOTE_DESK_013",
          "routeWeight": 13
        },
        {
          "key": "approval-board",
          "name": "Approval Board",
          "description": "Approval Board workspace owned by Enterprise Risk.",
          "serviceName": "RiskApprovalBoardLegacyService",
          "controllerName": "RiskApprovalBoardController",
          "templateUrl": "src/app/generated/modules/risk/approval-board/approval-board.html",
          "legacyCode": "RISK_APPROVAL_BOARD_014",
          "routeWeight": 14
        },
        {
          "key": "attachment-vault",
          "name": "Attachment Vault",
          "description": "Attachment Vault workspace owned by Enterprise Risk.",
          "serviceName": "RiskAttachmentVaultLegacyService",
          "controllerName": "RiskAttachmentVaultController",
          "templateUrl": "src/app/generated/modules/risk/attachment-vault/attachment-vault.html",
          "legacyCode": "RISK_ATTACHMENT_VAULT_015",
          "routeWeight": 15
        },
        {
          "key": "notification-rules",
          "name": "Notification Rules",
          "description": "Notification Rules workspace owned by Enterprise Risk.",
          "serviceName": "RiskNotificationRulesLegacyService",
          "controllerName": "RiskNotificationRulesController",
          "templateUrl": "src/app/generated/modules/risk/notification-rules/notification-rules.html",
          "legacyCode": "RISK_NOTIFICATION_RULES_016",
          "routeWeight": 16
        },
        {
          "key": "sla-monitor",
          "name": "Sla Monitor",
          "description": "Sla Monitor workspace owned by Enterprise Risk.",
          "serviceName": "RiskSlaMonitorLegacyService",
          "controllerName": "RiskSlaMonitorController",
          "templateUrl": "src/app/generated/modules/risk/sla-monitor/sla-monitor.html",
          "legacyCode": "RISK_SLA_MONITOR_017",
          "routeWeight": 17
        },
        {
          "key": "exception-queue",
          "name": "Exception Queue",
          "description": "Exception Queue workspace owned by Enterprise Risk.",
          "serviceName": "RiskExceptionQueueLegacyService",
          "controllerName": "RiskExceptionQueueController",
          "templateUrl": "src/app/generated/modules/risk/exception-queue/exception-queue.html",
          "legacyCode": "RISK_EXCEPTION_QUEUE_018",
          "routeWeight": 18
        }
      ]
    }
  ],
  "metrics": {
    "domainCount": 12,
    "featureCount": 216,
    "generatedAt": "2026-07-09T00:00:00.000Z"
  }
});
})(window.angular);
