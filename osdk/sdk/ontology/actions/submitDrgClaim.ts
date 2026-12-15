import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitDrgClaim {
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
    operatorGated: {
      displayName: 'OperatorGated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recedenShurui: {
      displayName: 'RecedenShurui';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shinseiKaisshi: {
      displayName: 'ShinseiKaisshi';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shinseiShasuu: {
      displayName: 'ShinseiShasuu';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    shinseiStatus: {
      displayName: 'ShinseiStatus';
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
   * Submit a DRG claim to the payer institution via operator-gated transmission.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatorGated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recedenShurui: ActionParam.PrimitiveType<'string'>;

    readonly shinseiKaisshi: ActionParam.PrimitiveType<'timestamp'>;

    readonly shinseiShasuu: ActionParam.PrimitiveType<'integer'>;

    readonly shinseiStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a DRG claim to the payer institution via operator-gated transmission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitDrgClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitDrgClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a DRG claim to the payer institution via operator-gated transmission.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [operatorGated]
 * @param {ActionParam.PrimitiveType<"string">} recedenShurui
 * @param {ActionParam.PrimitiveType<"timestamp">} shinseiKaisshi
 * @param {ActionParam.PrimitiveType<"integer">} shinseiShasuu
 * @param {ActionParam.PrimitiveType<"string">} [shinseiStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitDrgClaim extends ActionDefinition<submitDrgClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitDrgClaim';
    description: 'Submit a DRG claim to the payer institution via operator-gated transmission.';
    displayName: 'DRG請求送信';
    modifiedEntities: {
      RecedenDenShinsei: {
        created: true;
        modified: false;
      };
    };
    parameters: submitDrgClaim.ParamsDefinition;
    rid: 'ri.action.submit-drg-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-drg-claim';

    signatures: submitDrgClaim.Signatures;
  };
  apiName: 'submitDrgClaim';
  type: 'action';
  unsanitizedApiName: 'submit-drg-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitDrgClaim: submitDrgClaim = {
  apiName: 'submitDrgClaim',
  type: 'action',
  unsanitizedApiName: 'submit-drg-claim',
  osdkMetadata: $osdkMetadata,
};
