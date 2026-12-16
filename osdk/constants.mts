export const REPO_FULL_NAME = "cloud-itonami/app-itonami-iryo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-iryo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iryorezeptbilling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIryo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Iryo Medical Billing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Japanese medical billing (レセプト) computation, electronic claim submission (レセ電), and payer institution management within the iryo engine." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "iryoRezeptBillingToRepositoryAnchor",
    "fromObject": "NyushaIryouEncounter",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "iryoRezeptBillingToCanonicalParent",
    "fromObject": "NyushaIryouEncounter",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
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
  "RezeptLineItem": "entityId",
  "RecedenDenShinsei": "entityId",
  "HoshouKikanShinsei": "entityId",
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
  "validate-claim-consistency": {
    "objectType": "RezeptSanseiRecord",
    "primaryKey": "entityId"
  },
  "register-payer-institution": {
    "objectType": "HoshouKikanShinsei",
    "primaryKey": "entityId"
  },
  "submit-drg-claim": {
    "objectType": "RecedenDenShinsei",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
