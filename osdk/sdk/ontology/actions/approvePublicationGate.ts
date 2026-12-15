import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approvePublicationGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allChecksGreen: {
      displayName: 'AllChecksGreen';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    approvedBy: {
      displayName: 'ApprovedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    blockedReason: {
      displayName: 'BlockedReason';
      multiplicity: false;
      nullable: true;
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
    gateId: {
      displayName: 'GateId';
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
    humanApproved: {
      displayName: 'HumanApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Record explicit human approval of the publication gate, setting humanApproved and approvedBy.
   */
  export interface Params {
    readonly allChecksGreen: ActionParam.PrimitiveType<'boolean'>;

    readonly approvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly approvedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly blockedReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record explicit human approval of the publication gate, setting humanApproved and approvedBy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approvePublicationGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approvePublicationGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record explicit human approval of the publication gate, setting humanApproved and approvedBy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} allChecksGreen
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvedAt]
 * @param {ActionParam.PrimitiveType<"string">} [approvedBy]
 * @param {ActionParam.PrimitiveType<"string">} [blockedReason]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} humanApproved
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approvePublicationGate extends ActionDefinition<approvePublicationGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approvePublicationGate';
    description: 'Record explicit human approval of the publication gate, setting humanApproved and approvedBy.';
    displayName: 'Approve Publication Gate';
    modifiedEntities: {
      PublicationGate: {
        created: true;
        modified: false;
      };
    };
    parameters: approvePublicationGate.ParamsDefinition;
    rid: 'ri.action.approve-publication-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-publication-gate';

    signatures: approvePublicationGate.Signatures;
  };
  apiName: 'approvePublicationGate';
  type: 'action';
  unsanitizedApiName: 'approve-publication-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const approvePublicationGate: approvePublicationGate = {
  apiName: 'approvePublicationGate',
  type: 'action',
  unsanitizedApiName: 'approve-publication-gate',
  osdkMetadata: $osdkMetadata,
};
