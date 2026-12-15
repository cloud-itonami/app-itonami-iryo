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
    byoinShusokushitsu: {
      displayName: 'ByoinShusokushitsu';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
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
    phiFreeGatePassed: {
      displayName: 'PhiFreeGatePassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shinryouKaisshi: {
      displayName: 'ShinryouKaisshi';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shinryouKarteId: {
      displayName: 'ShinryouKarteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shinryouKubun: {
      displayName: 'ShinryouKubun';
      multiplicity: false;
      nullable: false;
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
   * Ingest a billing hand-off from karute EMR, validate PHI-free gate and create an encounter record.
   */
  export interface Params {
    readonly byoinShusokushitsu: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phiFreeGatePassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shinryouKaisshi: ActionParam.PrimitiveType<'timestamp'>;

    readonly shinryouKarteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly shinryouKubun: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a billing hand-off from karute EMR, validate PHI-free gate and create an encounter record.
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
 * Ingest a billing hand-off from karute EMR, validate PHI-free gate and create an encounter record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} byoinShusokushitsu
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [phiFreeGatePassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} shinryouKaisshi
 * @param {ActionParam.PrimitiveType<"string">} [shinryouKarteId]
 * @param {ActionParam.PrimitiveType<"string">} shinryouKubun
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestBillingEncounter extends ActionDefinition<ingestBillingEncounter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestBillingEncounter';
    description: 'Ingest a billing hand-off from karute EMR, validate PHI-free gate and create an encounter record.';
    displayName: '請求受理';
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
