import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleRepairSlot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedTechnicianId: {
      displayName: 'AssignedTechnicianId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    capacityUsed: {
      displayName: 'CapacityUsed';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    confirmed: {
      displayName: 'Confirmed';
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
    slotEnd: {
      displayName: 'SlotEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    slotStart: {
      displayName: 'SlotStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Propose a time slot for a repair job, pending governor approval before confirmation.
   */
  export interface Params {
    readonly assignedTechnicianId: ActionParam.PrimitiveType<'string'>;

    readonly capacityUsed?: ActionParam.PrimitiveType<'double'> | null;

    readonly confirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly slotEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly slotStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a time slot for a repair job, pending governor approval before confirmation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleRepairSlot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleRepairSlot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose a time slot for a repair job, pending governor approval before confirmation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedTechnicianId
 * @param {ActionParam.PrimitiveType<"double">} [capacityUsed]
 * @param {ActionParam.PrimitiveType<"boolean">} [confirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} slotEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} slotStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleRepairSlot extends ActionDefinition<scheduleRepairSlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleRepairSlot';
    description: 'Propose a time slot for a repair job, pending governor approval before confirmation.';
    displayName: 'Schedule Repair Slot';
    modifiedEntities: {
      ShopSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleRepairSlot.ParamsDefinition;
    rid: 'ri.action.schedule-repair-slot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-repair-slot';

    signatures: scheduleRepairSlot.Signatures;
  };
  apiName: 'scheduleRepairSlot';
  type: 'action';
  unsanitizedApiName: 'schedule-repair-slot';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleRepairSlot: scheduleRepairSlot = {
  apiName: 'scheduleRepairSlot',
  type: 'action',
  unsanitizedApiName: 'schedule-repair-slot',
  osdkMetadata: $osdkMetadata,
};
