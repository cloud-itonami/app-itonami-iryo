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

export namespace RezeptLineItem {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'sanseiTen'
    | 'shinryouKaisshi'
    | 'shinryouKubunCode'
    | 'shuuryouKaisuu'
    | 'updatedAt'
    | 'validationDigest'
    | 'yakuhinKubun';

  export interface Links {
    readonly parentClaimRecord: $SingleLinkAccessor<RezeptSanseiRecord>;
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
     *   display name: 'SanseiTen'
     */
    readonly sanseiTen: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShinryouKaisshi'
     */
    readonly shinryouKaisshi: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShinryouKubunCode'
     */
    readonly shinryouKubunCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShuuryouKaisuu'
     */
    readonly shuuryouKaisuu: $PropType['integer'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'YakuhinKubun'
     */
    readonly yakuhinKubun: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RezeptLineItem, RezeptLineItem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RezeptLineItem.Props = keyof RezeptLineItem.Props,
  > = $Osdk.Instance<RezeptLineItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RezeptLineItem.Props = keyof RezeptLineItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RezeptLineItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RezeptLineItem';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RezeptLineItem.ObjectSet;
    props: RezeptLineItem.Props;
    linksType: RezeptLineItem.Links;
    strictProps: RezeptLineItem.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RezeptLineItem';
    description: 'An individual line item within a claim record representing a single billable service, drug, or procedure.';
    displayName: 'レセプト明細';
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
      parentClaimRecord: $ObjectMetadata.Link<RezeptSanseiRecord, false>;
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
       *   display name: 'SanseiTen'
       */
      sanseiTen: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinryouKaisshi'
       */
      shinryouKaisshi: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinryouKubunCode'
       */
      shinryouKubunCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShuuryouKaisuu'
       */
      shuuryouKaisuu: $PropertyDef<'integer', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'YakuhinKubun'
       */
      yakuhinKubun: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RezeptLineItem';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RezeptLineItem = {
  type: 'object',
  apiName: 'RezeptLineItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RezeptLineItem',
  },
} satisfies RezeptLineItem & { internalDoNotUseMetadata: { rid: string } } as RezeptLineItem;
