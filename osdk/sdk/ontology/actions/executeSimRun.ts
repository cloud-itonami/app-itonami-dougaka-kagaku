import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeSimRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    converged: {
      displayName: 'Converged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datomCount: {
      displayName: 'DatomCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    solverModule: {
      displayName: 'SolverModule';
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
    wallClockSeconds: {
      displayName: 'WallClockSeconds';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Dispatch a kotoba-lang solver for the given topic and record wall-clock time, datom count, and convergence.
   */
  export interface Params {
    readonly converged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly solverModule: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wallClockSeconds: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatch a kotoba-lang solver for the given topic and record wall-clock time, datom count, and convergence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeSimRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeSimRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatch a kotoba-lang solver for the given topic and record wall-clock time, datom count, and convergence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [converged]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [datomCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"string">} solverModule
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} wallClockSeconds
 */
export interface executeSimRun extends ActionDefinition<executeSimRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeSimRun';
    description: 'Dispatch a kotoba-lang solver for the given topic and record wall-clock time, datom count, and convergence.';
    displayName: 'Execute Simulation Run';
    modifiedEntities: {
      SimRun: {
        created: true;
        modified: false;
      };
    };
    parameters: executeSimRun.ParamsDefinition;
    rid: 'ri.action.execute-sim-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-sim-run';

    signatures: executeSimRun.Signatures;
  };
  apiName: 'executeSimRun';
  type: 'action';
  unsanitizedApiName: 'execute-sim-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeSimRun: executeSimRun = {
  apiName: 'executeSimRun',
  type: 'action',
  unsanitizedApiName: 'execute-sim-run',
  osdkMetadata: $osdkMetadata,
};
