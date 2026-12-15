export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3319" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-331-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.otherequipmentrepair" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3319" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 3319 Other Equipment Repair Coordination" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for repair-shop operations of miscellaneous equipment (ISIC Rev.5 3319), where the Repair Advisor proposes and the Repair Governor gates every action without holding equipme" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/other-equipment-repair-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairJob": "entityId",
  "RepairTechnician": "entityId",
  "RepairProposal": "entityId",
  "SafetyConcern": "entityId",
  "AuditLedgerEntry": "entityId",
  "ShopSchedule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-repair-plan": {
    "objectType": "RepairProposal",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "schedule-repair-slot": {
    "objectType": "ShopSchedule",
    "primaryKey": "entityId"
  },
  "approve-governor-gate": {
    "objectType": "RepairJob",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
