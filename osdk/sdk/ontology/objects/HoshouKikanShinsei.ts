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

export namespace HoshouKikanShinsei {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hoshouKikanShurui'
    | 'shinseiKaisshi'
    | 'shinseiKakushiki'
    | 'shinseiStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly receivingPayer: $SingleLinkAccessor<RezeptSanseiRecord>;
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
     *   display name: 'HoshouKikanShurui'
     */
    readonly hoshouKikanShurui: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShinseiKaisshi'
     */
    readonly shinseiKaisshi: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShinseiKakushiki'
     */
    readonly shinseiKakushiki: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HoshouKikanShinsei, HoshouKikanShinsei.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HoshouKikanShinsei.Props = keyof HoshouKikanShinsei.Props,
  > = $Osdk.Instance<HoshouKikanShinsei, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HoshouKikanShinsei.Props = keyof HoshouKikanShinsei.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HoshouKikanShinsei extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HoshouKikanShinsei';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HoshouKikanShinsei.ObjectSet;
    props: HoshouKikanShinsei.Props;
    linksType: HoshouKikanShinsei.Links;
    strictProps: HoshouKikanShinsei.StrictProps;
    requiredProps: 'entityId';
    apiName: 'HoshouKikanShinsei';
    description: 'A payer institution (基金, 国保連, 社会保険) that receives electronic claim submissions.';
    displayName: '保険者機関';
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
      receivingPayer: $ObjectMetadata.Link<RezeptSanseiRecord, false>;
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
       *   display name: 'HoshouKikanShurui'
       */
      hoshouKikanShurui: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinseiKaisshi'
       */
      shinseiKaisshi: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinseiKakushiki'
       */
      shinseiKakushiki: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.HoshouKikanShinsei';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const HoshouKikanShinsei = {
  type: 'object',
  apiName: 'HoshouKikanShinsei',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HoshouKikanShinsei',
  },
} satisfies HoshouKikanShinsei & { internalDoNotUseMetadata: { rid: string } } as HoshouKikanShinsei;
