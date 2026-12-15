import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateClaimConsistency {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    rezeptKaisshi: {
      displayName: 'RezeptKaisshi';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sanseiKubun: {
      displayName: 'SanseiKubun';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sanseiTen: {
      displayName: 'SanseiTen';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    shinryouKubunKubun: {
      displayName: 'ShinryouKubunKubun';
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
    validationPassed: {
      displayName: 'ValidationPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Run validate cell checks to confirm billing consistency before submission.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rezeptKaisshi: ActionParam.PrimitiveType<'timestamp'>;

    readonly sanseiKubun: ActionParam.PrimitiveType<'string'>;

    readonly sanseiTen: ActionParam.PrimitiveType<'integer'>;

    readonly shinryouKubunKubun?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationPassed?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run validate cell checks to confirm billing consistency before submission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateClaimConsistency.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateClaimConsistency.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run validate cell checks to confirm billing consistency before submission.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} rezeptKaisshi
 * @param {ActionParam.PrimitiveType<"string">} sanseiKubun
 * @param {ActionParam.PrimitiveType<"integer">} sanseiTen
 * @param {ActionParam.PrimitiveType<"string">} [shinryouKubunKubun]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [validationPassed]
 */
export interface validateClaimConsistency extends ActionDefinition<validateClaimConsistency.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateClaimConsistency';
    description: 'Run validate cell checks to confirm billing consistency before submission.';
    displayName: '算定整合性検証';
    modifiedEntities: {
      RezeptSanseiRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: validateClaimConsistency.ParamsDefinition;
    rid: 'ri.action.validate-claim-consistency';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-claim-consistency';

    signatures: validateClaimConsistency.Signatures;
  };
  apiName: 'validateClaimConsistency';
  type: 'action';
  unsanitizedApiName: 'validate-claim-consistency';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateClaimConsistency: validateClaimConsistency = {
  apiName: 'validateClaimConsistency',
  type: 'action',
  unsanitizedApiName: 'validate-claim-consistency',
  osdkMetadata: $osdkMetadata,
};
