import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeRepairPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedPartsCost: {
      displayName: 'EstimatedPartsCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedTimestamp: {
      displayName: 'GeneratedTimestamp';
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
    governorGateResult: {
      displayName: 'GovernorGateResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalText: {
      displayName: 'ProposalText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedSteps: {
      displayName: 'ProposedSteps';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Generate a proposal-only repair plan for a job via the Repair Advisor; never issues equipment-control commands.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedPartsCost: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorGateResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalText: ActionParam.PrimitiveType<'string'>;

    readonly proposedSteps: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a proposal-only repair plan for a job via the Repair Advisor; never issues equipment-control commands.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeRepairPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeRepairPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a proposal-only repair plan for a job via the Repair Advisor; never issues equipment-control commands.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedPartsCost
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorGateResult]
 * @param {ActionParam.PrimitiveType<"string">} proposalText
 * @param {ActionParam.PrimitiveType<"integer">} proposedSteps
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeRepairPlan extends ActionDefinition<proposeRepairPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeRepairPlan';
    description: 'Generate a proposal-only repair plan for a job via the Repair Advisor; never issues equipment-control commands.';
    displayName: 'Propose Repair Plan';
    modifiedEntities: {
      RepairProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeRepairPlan.ParamsDefinition;
    rid: 'ri.action.propose-repair-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-repair-plan';

    signatures: proposeRepairPlan.Signatures;
  };
  apiName: 'proposeRepairPlan';
  type: 'action';
  unsanitizedApiName: 'propose-repair-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeRepairPlan: proposeRepairPlan = {
  apiName: 'proposeRepairPlan',
  type: 'action',
  unsanitizedApiName: 'propose-repair-plan',
  osdkMetadata: $osdkMetadata,
};
