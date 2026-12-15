import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeEpisodeScript {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allClaimsVerified: {
      displayName: 'AllClaimsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    claimCount: {
      displayName: 'ClaimCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dialogueLines: {
      displayName: 'DialogueLines';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    draftedAt: {
      displayName: 'DraftedAt';
      multiplicity: false;
      nullable: true;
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
    finalizedAt: {
      displayName: 'FinalizedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scriptSlug: {
      displayName: 'ScriptSlug';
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
   * Mark the script as finalized, requiring allClaimsVerified to be true.
   */
  export interface Params {
    readonly allClaimsVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly claimCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dialogueLines: ActionParam.PrimitiveType<'integer'>;

    readonly draftedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalizedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly scriptSlug: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark the script as finalized, requiring allClaimsVerified to be true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeEpisodeScript.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeEpisodeScript.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark the script as finalized, requiring allClaimsVerified to be true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [allClaimsVerified]
 * @param {ActionParam.PrimitiveType<"integer">} claimCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} dialogueLines
 * @param {ActionParam.PrimitiveType<"timestamp">} [draftedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [finalizedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} scriptSlug
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeEpisodeScript extends ActionDefinition<finalizeEpisodeScript.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeEpisodeScript';
    description: 'Mark the script as finalized, requiring allClaimsVerified to be true.';
    displayName: 'Finalize Episode Script';
    modifiedEntities: {
      EpisodeScript: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeEpisodeScript.ParamsDefinition;
    rid: 'ri.action.finalize-episode-script';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-episode-script';

    signatures: finalizeEpisodeScript.Signatures;
  };
  apiName: 'finalizeEpisodeScript';
  type: 'action';
  unsanitizedApiName: 'finalize-episode-script';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeEpisodeScript: finalizeEpisodeScript = {
  apiName: 'finalizeEpisodeScript',
  type: 'action',
  unsanitizedApiName: 'finalize-episode-script',
  osdkMetadata: $osdkMetadata,
};
