import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyClaimProvenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimedUnit: {
      displayName: 'ClaimedUnit';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    claimedValue: {
      displayName: 'ClaimedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    claimId: {
      displayName: 'ClaimId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    provenanceKind: {
      displayName: 'ProvenanceKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relativeError: {
      displayName: 'RelativeError';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    verifiedValue: {
      displayName: 'VerifiedValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Run the provenance check (sim value match ≤2%, constant exact match, or citation human-verified) and set isVerified.
   */
  export interface Params {
    readonly claimedUnit?: ActionParam.PrimitiveType<'string'> | null;

    readonly claimedValue: ActionParam.PrimitiveType<'double'>;

    readonly claimId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly provenanceKind: ActionParam.PrimitiveType<'string'>;

    readonly relativeError?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedValue?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the provenance check (sim value match ≤2%, constant exact match, or citation human-verified) and set isVerified.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyClaimProvenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyClaimProvenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the provenance check (sim value match ≤2%, constant exact match, or citation human-verified) and set isVerified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [claimedUnit]
 * @param {ActionParam.PrimitiveType<"double">} claimedValue
 * @param {ActionParam.PrimitiveType<"string">} claimId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} provenanceKind
 * @param {ActionParam.PrimitiveType<"double">} [relativeError]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [verifiedValue]
 */
export interface verifyClaimProvenance extends ActionDefinition<verifyClaimProvenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyClaimProvenance';
    description: 'Run the provenance check (sim value match ≤2%, constant exact match, or citation human-verified) and set isVerified.';
    displayName: 'Verify Claim Provenance';
    modifiedEntities: {
      NumericalClaim: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyClaimProvenance.ParamsDefinition;
    rid: 'ri.action.verify-claim-provenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-claim-provenance';

    signatures: verifyClaimProvenance.Signatures;
  };
  apiName: 'verifyClaimProvenance';
  type: 'action';
  unsanitizedApiName: 'verify-claim-provenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyClaimProvenance: verifyClaimProvenance = {
  apiName: 'verifyClaimProvenance',
  type: 'action',
  unsanitizedApiName: 'verify-claim-provenance',
  osdkMetadata: $osdkMetadata,
};
