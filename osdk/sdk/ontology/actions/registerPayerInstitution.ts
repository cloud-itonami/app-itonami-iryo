import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPayerInstitution {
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
    hoshouKikanShurui: {
      displayName: 'HoshouKikanShurui';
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
    shinseiKakushiki: {
      displayName: 'ShinseiKakushiki';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Register a new payer institution (基金/国保連) for claim submission routing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hoshouKikanShurui: ActionParam.PrimitiveType<'string'>;

    readonly shinseiKaisshi: ActionParam.PrimitiveType<'timestamp'>;

    readonly shinseiKakushiki: ActionParam.PrimitiveType<'string'>;

    readonly shinseiStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new payer institution (基金/国保連) for claim submission routing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPayerInstitution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPayerInstitution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new payer institution (基金/国保連) for claim submission routing.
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
 * @param {ActionParam.PrimitiveType<"string">} hoshouKikanShurui
 * @param {ActionParam.PrimitiveType<"timestamp">} shinseiKaisshi
 * @param {ActionParam.PrimitiveType<"string">} shinseiKakushiki
 * @param {ActionParam.PrimitiveType<"string">} [shinseiStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPayerInstitution extends ActionDefinition<registerPayerInstitution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPayerInstitution';
    description: 'Register a new payer institution (基金/国保連) for claim submission routing.';
    displayName: '保険者機関登録';
    modifiedEntities: {
      HoshouKikanShinsei: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPayerInstitution.ParamsDefinition;
    rid: 'ri.action.register-payer-institution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-payer-institution';

    signatures: registerPayerInstitution.Signatures;
  };
  apiName: 'registerPayerInstitution';
  type: 'action';
  unsanitizedApiName: 'register-payer-institution';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPayerInstitution: registerPayerInstitution = {
  apiName: 'registerPayerInstitution',
  type: 'action',
  unsanitizedApiName: 'register-payer-institution',
  osdkMetadata: $osdkMetadata,
};
