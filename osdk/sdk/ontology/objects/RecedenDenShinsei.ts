import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RezeptSanseiRecord } from './RezeptSanseiRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RecedenDenShinsei {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'operatorGated'
    | 'recedenShurui'
    | 'shinseiKaisshi'
    | 'shinseiShasuu'
    | 'shinseiStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceClaimRecord: $SingleLinkAccessor<RezeptSanseiRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorGated'
     */
    readonly operatorGated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecedenShurui'
     */
    readonly recedenShurui: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShinseiKaisshi'
     */
    readonly shinseiKaisshi: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShinseiShasuu'
     */
    readonly shinseiShasuu: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShinseiStatus'
     */
    readonly shinseiStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RecedenDenShinsei, RecedenDenShinsei.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RecedenDenShinsei.Props = keyof RecedenDenShinsei.Props,
  > = $Osdk.Instance<RecedenDenShinsei, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RecedenDenShinsei.Props = keyof RecedenDenShinsei.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RecedenDenShinsei extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RecedenDenShinsei';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RecedenDenShinsei.ObjectSet;
    props: RecedenDenShinsei.Props;
    linksType: RecedenDenShinsei.Links;
    strictProps: RecedenDenShinsei.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RecedenDenShinsei';
    description: 'An electronic claim submission record (レセ電) prepared for transmission to payer institutions via online billing.';
    displayName: 'レセ電送信記録';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      sourceClaimRecord: $ObjectMetadata.Link<RezeptSanseiRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorGated'
       */
      operatorGated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecedenShurui'
       */
      recedenShurui: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinseiKaisshi'
       */
      shinseiKaisshi: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinseiShasuu'
       */
      shinseiShasuu: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinseiStatus'
       */
      shinseiStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RecedenDenShinsei';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RecedenDenShinsei = {
  type: 'object',
  apiName: 'RecedenDenShinsei',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RecedenDenShinsei',
  },
} satisfies RecedenDenShinsei & { internalDoNotUseMetadata: { rid: string } } as RecedenDenShinsei;
