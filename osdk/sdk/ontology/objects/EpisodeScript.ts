import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EpisodeTopic } from './EpisodeTopic.js';
import type { NumericalClaim } from './NumericalClaim.js';
import type { PublicationGate } from './PublicationGate.js';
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

export namespace EpisodeScript {
  export type PropertyKeys =
    | 'allClaimsVerified'
    | 'claimCount'
    | 'createdAt'
    | 'dialogueLines'
    | 'draftedAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'finalizedAt'
    | 'governanceStatus'
    | 'scriptSlug'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly claims: NumericalClaim.ObjectSet;
    readonly publicationGates: PublicationGate.ObjectSet;
    readonly topic: $SingleLinkAccessor<EpisodeTopic>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllClaimsVerified'
     */
    readonly allClaimsVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimCount'
     */
    readonly claimCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DialogueLines'
     */
    readonly dialogueLines: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DraftedAt'
     */
    readonly draftedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'FinalizedAt'
     */
    readonly finalizedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScriptSlug'
     */
    readonly scriptSlug: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EpisodeScript, EpisodeScript.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EpisodeScript.Props = keyof EpisodeScript.Props,
  > = $Osdk.Instance<EpisodeScript, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EpisodeScript.Props = keyof EpisodeScript.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EpisodeScript extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EpisodeScript';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EpisodeScript.ObjectSet;
    props: EpisodeScript.Props;
    linksType: EpisodeScript.Links;
    strictProps: EpisodeScript.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EpisodeScript';
    description: 'The L/R dialogue script for one episode, containing every numerical claim with mandatory provenance.';
    displayName: 'Episode Script';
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
      claims: $ObjectMetadata.Link<NumericalClaim, true>;
      publicationGates: $ObjectMetadata.Link<PublicationGate, true>;
      topic: $ObjectMetadata.Link<EpisodeTopic, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllClaimsVerified'
       */
      allClaimsVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimCount'
       */
      claimCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DialogueLines'
       */
      dialogueLines: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DraftedAt'
       */
      draftedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FinalizedAt'
       */
      finalizedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScriptSlug'
       */
      scriptSlug: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EpisodeScript';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EpisodeScript = {
  type: 'object',
  apiName: 'EpisodeScript',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EpisodeScript',
  },
} satisfies EpisodeScript & { internalDoNotUseMetadata: { rid: string } } as EpisodeScript;
