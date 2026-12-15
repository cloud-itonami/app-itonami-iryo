import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NyushaIryouEncounter } from './NyushaIryouEncounter.js';
import type { RezeptLineItem } from './RezeptLineItem.js';
import type { HoshouKikanShinsei } from './HoshouKikanShinsei.js';
import type { RecedenDenShinsei } from './RecedenDenShinsei.js';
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

export namespace RezeptSanseiRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'rezeptKaisshi'
    | 'sanseiKubun'
    | 'sanseiTen'
    | 'shinryouKubunKubun'
    | 'updatedAt'
    | 'validationDigest'
    | 'validationPassed';

  export interface Links {
    readonly lineItems: RezeptLineItem.ObjectSet;
    readonly recedenSubmissions: RecedenDenShinsei.ObjectSet;
    readonly sourceEncounter: $SingleLinkAccessor<NyushaIryouEncounter>;
    readonly submittedClaims: HoshouKikanShinsei.ObjectSet;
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
     *   display name: 'RezeptKaisshi'
     */
    readonly rezeptKaisshi: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SanseiKubun'
     */
    readonly sanseiKubun: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SanseiTen'
     */
    readonly sanseiTen: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShinryouKubunKubun'
     */
    readonly shinryouKubunKubun: $PropType['string'] | undefined;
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
     *   display name: 'ValidationPassed'
     */
    readonly validationPassed: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RezeptSanseiRecord, RezeptSanseiRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RezeptSanseiRecord.Props = keyof RezeptSanseiRecord.Props,
  > = $Osdk.Instance<RezeptSanseiRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RezeptSanseiRecord.Props = keyof RezeptSanseiRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RezeptSanseiRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RezeptSanseiRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RezeptSanseiRecord.ObjectSet;
    props: RezeptSanseiRecord.Props;
    linksType: RezeptSanseiRecord.Links;
    strictProps: RezeptSanseiRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RezeptSanseiRecord';
    description: 'A computed medical fee claim record containing point calculations and line items derived from encounter data.';
    displayName: 'レセプト算定記録';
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
      lineItems: $ObjectMetadata.Link<RezeptLineItem, true>;
      recedenSubmissions: $ObjectMetadata.Link<RecedenDenShinsei, true>;
      sourceEncounter: $ObjectMetadata.Link<NyushaIryouEncounter, false>;
      submittedClaims: $ObjectMetadata.Link<HoshouKikanShinsei, true>;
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
       *   display name: 'RezeptKaisshi'
       */
      rezeptKaisshi: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SanseiKubun'
       */
      sanseiKubun: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SanseiTen'
       */
      sanseiTen: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinryouKubunKubun'
       */
      shinryouKubunKubun: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ValidationPassed'
       */
      validationPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.RezeptSanseiRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RezeptSanseiRecord = {
  type: 'object',
  apiName: 'RezeptSanseiRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RezeptSanseiRecord',
  },
} satisfies RezeptSanseiRecord & { internalDoNotUseMetadata: { rid: string } } as RezeptSanseiRecord;
