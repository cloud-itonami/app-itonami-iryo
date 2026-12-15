export const REPO_FULL_NAME = "cloud-itonami/app-itonami-iryo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-iryo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iryorezeptbilling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIryo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Iryo Medical Billing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Japan's medical billing engine (レセプト) covering encounter ingestion, fee calculation, electronic claim generation, and payer submission workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iryo-rezept-billing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "NyushaIryouEncounter": "entityId",
  "RezeptSanseiRecord": "entityId",
  "RecedenDenShinsei": "entityId",
  "HoshouKikanShinsei": "entityId",
  "RezeptLineItem": "entityId",
  "KarteHandoffRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-billing-encounter": {
    "objectType": "NyushaIryouEncounter",
    "primaryKey": "entityId"
  },
  "compute-rezept-points": {
    "objectType": "RezeptSanseiRecord",
    "primaryKey": "entityId"
  },
  "generate-receden-claim": {
    "objectType": "RecedenDenShinsei",
    "primaryKey": "entityId"
  },
  "submit-drg-claim": {
    "objectType": "RecedenDenShinsei",
    "primaryKey": "entityId"
  },
  "validate-claim-consistency": {
    "objectType": "RezeptSanseiRecord",
    "primaryKey": "entityId"
  },
  "register-payer-institution": {
    "objectType": "HoshouKikanShinsei",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
