import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objNyushaIryouEncounter = defineObject({
  apiName: "NyushaIryouEncounter",
  displayName: "Inpatient Medical Encounter",
  pluralDisplayName: "Inpatient Medical Encounters",
  description: "A hospitalization encounter ingested from karute EMR billing hand-off, representing the clinical episode eligible for レセプト computation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patientId: str(),
    admissionDate: ts(),
    dischargeDate: ts(),
    bedOccupancyDays: int(),
    consentCapabilityUri: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRezeptSanseiRecord = defineObject({
  apiName: "RezeptSanseiRecord",
  displayName: "Rezept Sansei (Billing Record)",
  pluralDisplayName: "Rezept Sansei (Billing Record)s",
  description: "Computed レセプト (medical fee billing record) containing point calculations and DRG classification for a given encounter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalPoints: dbl(),
    drgCode: str(),
    drgPoints: dbl(),
    computedAt: ts(),
    isFinalized: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRezeptLineItem = defineObject({
  apiName: "RezeptLineItem",
  displayName: "Rezept Line Item",
  pluralDisplayName: "Rezept Line Items",
  description: "Individual billing line item (診療報酬明細) within a Sansei record, representing a specific medical procedure, drug, or service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shishiCode: str(),
    linePoints: dbl(),
    quantity: int(),
    unitPrice: dbl(),
    drugTenCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecedenDenShinsei = defineObject({
  apiName: "RecedenDenShinsei",
  displayName: "Receden Den Shinsei (Electronic Claim Submission)",
  pluralDisplayName: "Receden Den Shinsei (Electronic Claim Submission)s",
  description: "レセ電 (electronic claim) submission record in IR/RE/HO/SY/SI/IY/TO format for online billing to payer institutions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimFormat: str(),
    submittedAt: ts(),
    payerInstitutionCode: str(),
    claimStatus: str(),
    isRetryEligible: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoshouKikanShinsei = defineObject({
  apiName: "HoshouKikanShinsei",
  displayName: "Hoshou Kikan Shinsei (Payer Institution)",
  pluralDisplayName: "Hoshou Kikan Shinsei (Payer Institution)s",
  description: "Registered payer institution (保険者) with coverage rules, claim acceptance criteria, and DRG payment policies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    institutionCode: str(),
    institutionName: str(),
    coverageType: str(),
    acceptsDrg: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKarteHandoffRecord = defineObject({
  apiName: "KarteHandoffRecord",
  displayName: "Karute Handoff Record",
  pluralDisplayName: "Karute Handoff Records",
  description: "Billing hand-off record from karute EMR to iryo, carrying DID/AT-URI references and consent capability verification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceDid: str(),
    atUri: str(),
    consentVerified: bool(),
    handoffTimestamp: ts(),
    phiFreeGatePassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEncounterHasSanseiRecord = defineLink({
  apiName: "encounterHasSanseiRecord",
  one: {
    object: objNyushaIryouEncounter,
    metadata: {
      apiName: "sanseiRecords",
      displayName: "sanseiRecords",
      pluralDisplayName: "sanseiRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRezeptSanseiRecord,
    metadata: {
      apiName: "encounter",
      displayName: "encounter",
      pluralDisplayName: "encounter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSanseiRecordHasLineItems = defineLink({
  apiName: "sanseiRecordHasLineItems",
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
      apiName: "sanseiRecord",
      displayName: "sanseiRecord",
      pluralDisplayName: "sanseiRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSanseiRecordSubmittedAsClaim = defineLink({
  apiName: "sanseiRecordSubmittedAsClaim",
  one: {
    object: objRezeptSanseiRecord,
    metadata: {
      apiName: "claimSubmissions",
      displayName: "claimSubmissions",
      pluralDisplayName: "claimSubmissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecedenDenShinsei,
    metadata: {
      apiName: "sanseiRecord",
      displayName: "sanseiRecord",
      pluralDisplayName: "sanseiRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClaimSubmittedToPayer = defineLink({
  apiName: "claimSubmittedToPayer",
  one: {
    object: objRecedenDenShinsei,
    metadata: {
      apiName: "payerInstitutions",
      displayName: "payerInstitutions",
      pluralDisplayName: "payerInstitutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHoshouKikanShinsei,
    metadata: {
      apiName: "claimSubmission",
      displayName: "claimSubmission",
      pluralDisplayName: "claimSubmission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHandoffProducedEncounter = defineLink({
  apiName: "handoffProducedEncounter",
  one: {
    object: objKarteHandoffRecord,
    metadata: {
      apiName: "encounters",
      displayName: "encounters",
      pluralDisplayName: "encounters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNyushaIryouEncounter,
    metadata: {
      apiName: "handoffRecord",
      displayName: "handoffRecord",
      pluralDisplayName: "handoffRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "iryoRezeptBillingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "iryoRezeptBillingGovernedRecords",
      displayName: "iryoRezeptBillingGovernedRecords",
      pluralDisplayName: "iryoRezeptBillingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNyushaIryouEncounter,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "iryoRezeptBillingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "iryoRezeptBillingDomainItems",
      displayName: "iryoRezeptBillingDomainItems",
      pluralDisplayName: "iryoRezeptBillingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNyushaIryouEncounter,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestBillingEncounter = defineCreateObjectAction({
  objectType: objNyushaIryouEncounter,
  apiName: "ingest-billing-encounter",
  displayName: "Ingest Billing Encounter",
  description: "Ingest a new billing encounter from karute EMR hand-off, validating PHI-free gate and consent capability before creating the encounter record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patientId: reqStr(),
    admissionDate: reqTs(),
    dischargeDate: reqTs(),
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
  displayName: "Compute Rezept Points",
  description: "Compute medical fee points (点数) for a billing record by aggregating line items and applying DRG classification rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalPoints: reqDbl(),
    drgCode: reqStr(),
    drgPoints: reqDbl(),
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
  displayName: "Generate Receden Claim",
  description: "Generate an electronic claim (レセ電) in the specified format (IR/RE/HO/SY/SI/IY/TO) from a finalized Sansei record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimFormat: reqStr(),
    submittedAt: reqTs(),
    payerInstitutionCode: reqStr(),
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
  displayName: "Validate Claim Consistency",
  description: "Run算定整合性 checks on a billing record to ensure point calculations, DRG codes, and line items are internally consistent.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalPoints: reqDbl(),
    drgCode: reqStr(),
    drgPoints: reqDbl(),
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
  displayName: "Register Payer Institution",
  description: "Register a new payer institution (保険者) with coverage rules and DRG acceptance configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    institutionCode: reqStr(),
    institutionName: reqStr(),
    coverageType: reqStr(),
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
  displayName: "Submit DRG Claim",
  description: "Submit a DRG-based claim to the designated payer institution, updating claim status and triggering retry logic if needed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimFormat: reqStr(),
    submittedAt: reqTs(),
    payerInstitutionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
