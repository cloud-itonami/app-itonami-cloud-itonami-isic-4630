export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4630" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-463-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fbtwholesaleprovision" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4630" as const;
export const ONTOLOGY_DISPLAY_NAME = "Food Beverage Tobacco Wholesale Provision Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4630 wholesale of food, beverages and tobacco covering provision-order intake, per-jurisdiction regulatory verification, delivery dispatch and invoice settlement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fbt-wholesale-provision-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProvisionOrder": "entityId",
  "RegulatoryVerification": "entityId",
  "DeliveryDispatch": "entityId",
  "InvoiceSettlement": "entityId",
  "CounterpartyRegistry": "entityId",
  "WarehouseInventory": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-provision-order": {
    "objectType": "ProvisionOrder",
    "primaryKey": "entityId"
  },
  "run-regulatory-verification": {
    "objectType": "RegulatoryVerification",
    "primaryKey": "entityId"
  },
  "dispatch-delivery": {
    "objectType": "DeliveryDispatch",
    "primaryKey": "entityId"
  },
  "settle-invoice": {
    "objectType": "InvoiceSettlement",
    "primaryKey": "entityId"
  },
  "register-counterparty": {
    "objectType": "CounterpartyRegistry",
    "primaryKey": "entityId"
  },
  "restock-inventory": {
    "objectType": "WarehouseInventory",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
