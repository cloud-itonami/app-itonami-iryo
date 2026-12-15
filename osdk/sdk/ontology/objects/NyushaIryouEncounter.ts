import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RezeptSanseiRecord } from './RezeptSanseiRecord.js';
import type { KarteHandoffRecord } from './KarteHandoffRecord.js';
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

export namespace NyushaIryouEncounter {
  export type PropertyKeys =
    | 'byoinShusokushitsu'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'phiFreeGatePassed'
    | 'shinryouKaisshi'
    | 'shinryouKarteId'
    | 'shinryouKubun'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly rezeptRecords: RezeptSanseiRecord.ObjectSet;
    readonly sourceHandoff: $SingleLinkAccessor<KarteHandoffRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ByoinShusokushitsu'
     */
    readonly byoinShusokushitsu: $PropType['string'] | undefined;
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
     *   display name: 'PhiFreeGatePassed'
     */
    readonly phiFreeGatePassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShinryouKaisshi'
     */
    readonly shinryouKaisshi: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShinryouKarteId'
     */
    readonly shinryouKarteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShinryouKubun'
     */
    readonly shinryouKubun: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<NyushaIryouEncounter, NyushaIryouEncounter.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NyushaIryouEncounter.Props = keyof NyushaIryouEncounter.Props,
  > = $Osdk.Instance<NyushaIryouEncounter, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NyushaIryouEncounter.Props = keyof NyushaIryouEncounter.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NyushaIryouEncounter extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NyushaIryouEncounter';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NyushaIryouEncounter.ObjectSet;
    props: NyushaIryouEncounter.Props;
    linksType: NyushaIryouEncounter.Links;
    strictProps: NyushaIryouEncounter.StrictProps;
    requiredProps: 'entityId';
    apiName: 'NyushaIryouEncounter';
    description: 'A clinical encounter record ingested from karute EMR billing hand-off, representing a patient visit eligible for fee calculation.';
    displayName: '入院外来診療記録';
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
      rezeptRecords: $ObjectMetadata.Link<RezeptSanseiRecord, true>;
      sourceHandoff: $ObjectMetadata.Link<KarteHandoffRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ByoinShusokushitsu'
       */
      byoinShusokushitsu: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'PhiFreeGatePassed'
       */
      phiFreeGatePassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinryouKaisshi'
       */
      shinryouKaisshi: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinryouKarteId'
       */
      shinryouKarteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShinryouKubun'
       */
      shinryouKubun: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.NyushaIryouEncounter';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const NyushaIryouEncounter = {
  type: 'object',
  apiName: 'NyushaIryouEncounter',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NyushaIryouEncounter',
  },
} satisfies NyushaIryouEncounter & { internalDoNotUseMetadata: { rid: string } } as NyushaIryouEncounter;
