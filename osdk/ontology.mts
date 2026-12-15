import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-iryo under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objNyushaIryouEncounter = defineObject({
  apiName: "NyushaIryouEncounter",
  displayName: "入院外来診療記録",
  pluralDisplayName: "入院外来診療記録s",
  description: "A clinical encounter record ingested from karute EMR billing hand-off, representing a patient visit eligible for fee calculation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shinryouKubun: str(),
    shinryouKaisshi: ts(),
    byoinShusokushitsu: str(),
    shinryouKarteId: str(),
    phiFreeGatePassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRezeptSanseiRecord = defineObject({
  apiName: "RezeptSanseiRecord",
  displayName: "レセプト算定記録",
  pluralDisplayName: "レセプト算定記録s",
  description: "A computed medical fee claim record containing point calculations and line items derived from encounter data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sanseiTen: int(),
    sanseiKubun: str(),
    rezeptKaisshi: ts(),
    shinryouKubunKubun: str(),
    validationPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecedenDenShinsei = defineObject({
  apiName: "RecedenDenShinsei",
  displayName: "レセ電送信記録",
  pluralDisplayName: "レセ電送信記録s",
  description: "An electronic claim submission record (レセ電) prepared for transmission to payer institutions via online billing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recedenShurui: str(),
    shinseiShasuu: int(),
    shinseiKaisshi: ts(),
    shinseiStatus: str(),
    operatorGated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoshouKikanShinsei = defineObject({
  apiName: "HoshouKikanShinsei",
  displayName: "保険者機関",
  pluralDisplayName: "保険者機関s",
  description: "A payer institution (基金, 国保連, 社会保険) that receives electronic claim submissions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hoshouKikanShurui: str(),
    shinseiKakushiki: str(),
    shinseiKaisshi: ts(),
    shinseiStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRezeptLineItem = defineObject({
  apiName: "RezeptLineItem",
  displayName: "レセプト明細",
  pluralDisplayName: "レセプト明細s",
  description: "An individual line item within a claim record representing a single billable service, drug, or procedure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shinryouKubunCode: str(),
    sanseiTen: int(),
    shinryouKaisshi: ts(),
    yakuhinKubun: str(),
    shuuryouKaisuu: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKarteHandoffRecord = defineObject({
  apiName: "KarteHandoffRecord",
  displayName: "カルテ受領記録",
  pluralDisplayName: "カルテ受領記録s",
  description: "A billing hand-off record from karute EMR containing DID/AT-URI and consent capability verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didUri: str(),
    atUri: str(),
    consentCapabilityUri: str(),
    handoffKaisshi: ts(),
    consentVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEncounterHasRezeptRecord = defineLink({
  apiName: "encounterHasRezeptRecord",
  one: {
    object: objNyushaIryouEncounter,
    metadata: {
      apiName: "rezeptRecords",
      displayName: "rezeptRecords",
      pluralDisplayName: "rezeptRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRezeptSanseiRecord,
    metadata: {
      apiName: "sourceEncounter",
      displayName: "sourceEncounter",
      pluralDisplayName: "sourceEncounter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRezeptRecordHasLineItems = defineLink({
  apiName: "rezeptRecordHasLineItems",
  one: {
    object: objRezeptSanseiRecord,
    metadata: {
      apiName: "lineItems",
      displayName: "lineItems",
      pluralDisplayName: "lineItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRezeptLineItem,
    metadata: {
      apiName: "parentClaimRecord",
      displayName: "parentClaimRecord",
      pluralDisplayName: "parentClaimRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRezeptRecordSubmittedToPayer = defineLink({
  apiName: "rezeptRecordSubmittedToPayer",
  one: {
    object: objRezeptSanseiRecord,
    metadata: {
      apiName: "submittedClaims",
      displayName: "submittedClaims",
      pluralDisplayName: "submittedClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHoshouKikanShinsei,
    metadata: {
      apiName: "receivingPayer",
      displayName: "receivingPayer",
      pluralDisplayName: "receivingPayer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHandoffProducesEncounter = defineLink({
  apiName: "handoffProducesEncounter",
  one: {
    object: objKarteHandoffRecord,
    metadata: {
      apiName: "producedEncounters",
      displayName: "producedEncounters",
      pluralDisplayName: "producedEncounters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNyushaIryouEncounter,
    metadata: {
      apiName: "sourceHandoff",
      displayName: "sourceHandoff",
      pluralDisplayName: "sourceHandoff",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecedenSubmissionForRecord = defineLink({
  apiName: "recedenSubmissionForRecord",
  one: {
    object: objRezeptSanseiRecord,
    metadata: {
      apiName: "recedenSubmissions",
      displayName: "recedenSubmissions",
      pluralDisplayName: "recedenSubmissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecedenDenShinsei,
    metadata: {
      apiName: "sourceClaimRecord",
      displayName: "sourceClaimRecord",
      pluralDisplayName: "sourceClaimRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestBillingEncounter = defineCreateObjectAction({
  objectType: objNyushaIryouEncounter,
  apiName: "ingest-billing-encounter",
  displayName: "請求受理",
  description: "Ingest a billing hand-off from karute EMR, validate PHI-free gate and create an encounter record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shinryouKubun: reqStr(),
    shinryouKaisshi: reqTs(),
    byoinShusokushitsu: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeRezeptPoints = defineCreateObjectAction({
  objectType: objRezeptSanseiRecord,
  apiName: "compute-rezept-points",
  displayName: "レセプト算定",
  description: "Calculate medical fee points for an encounter using the rezept cell engine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sanseiTen: reqInt(),
    sanseiKubun: reqStr(),
    rezeptKaisshi: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateRecedenClaim = defineCreateObjectAction({
  objectType: objRecedenDenShinsei,
  apiName: "generate-receden-claim",
  displayName: "レセ電生成",
  description: "Generate an electronic claim (レセ電) from a validated claim record for online submission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recedenShurui: reqStr(),
    shinseiShasuu: reqInt(),
    shinseiKaisshi: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitDrgClaim = defineCreateObjectAction({
  objectType: objRecedenDenShinsei,
  apiName: "submit-drg-claim",
  displayName: "DRG請求送信",
  description: "Submit a DRG claim to the payer institution via operator-gated transmission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recedenShurui: reqStr(),
    shinseiShasuu: reqInt(),
    shinseiKaisshi: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateClaimConsistency = defineCreateObjectAction({
  objectType: objRezeptSanseiRecord,
  apiName: "validate-claim-consistency",
  displayName: "算定整合性検証",
  description: "Run validate cell checks to confirm billing consistency before submission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sanseiTen: reqInt(),
    sanseiKubun: reqStr(),
    rezeptKaisshi: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPayerInstitution = defineCreateObjectAction({
  objectType: objHoshouKikanShinsei,
  apiName: "register-payer-institution",
  displayName: "保険者機関登録",
  description: "Register a new payer institution (基金/国保連) for claim submission routing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hoshouKikanShurui: reqStr(),
    shinseiKakushiki: reqStr(),
    shinseiKaisshi: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
