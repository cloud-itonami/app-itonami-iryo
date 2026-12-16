import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestBillingEncounter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    admissionDate: {
      displayName: 'AdmissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    bedOccupancyDays: {
      displayName: 'BedOccupancyDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consentCapabilityUri: {
      displayName: 'ConsentCapabilityUri';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dischargeDate: {
      displayName: 'DischargeDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    patientId: {
      displayName: 'PatientId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Ingest a new billing encounter from karute EMR hand-off, validating PHI-free gate and consent capability before creating the encounter record.
   */
  export interface Params {
    readonly admissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly bedOccupancyDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentCapabilityUri?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dischargeDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly patientId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new billing encounter from karute EMR hand-off, validating PHI-free gate and consent capability before creating the encounter record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestBillingEncounter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestBillingEncounter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new billing encounter from karute EMR hand-off, validating PHI-free gate and consent capability before creating the encounter record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} admissionDate
 * @param {ActionParam.PrimitiveType<"integer">} [bedOccupancyDays]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [consentCapabilityUri]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dischargeDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} patientId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestBillingEncounter extends ActionDefinition<ingestBillingEncounter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestBillingEncounter';
    description: 'Ingest a new billing encounter from karute EMR hand-off, validating PHI-free gate and consent capability before creating the encounter record.';
    displayName: 'Ingest Billing Encounter';
    modifiedEntities: {
      NyushaIryouEncounter: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestBillingEncounter.ParamsDefinition;
    rid: 'ri.action.ingest-billing-encounter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-billing-encounter';

    signatures: ingestBillingEncounter.Signatures;
  };
  apiName: 'ingestBillingEncounter';
  type: 'action';
  unsanitizedApiName: 'ingest-billing-encounter';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestBillingEncounter: ingestBillingEncounter = {
  apiName: 'ingestBillingEncounter',
  type: 'action',
  unsanitizedApiName: 'ingest-billing-encounter',
  osdkMetadata: $osdkMetadata,
};
