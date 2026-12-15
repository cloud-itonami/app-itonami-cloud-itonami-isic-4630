import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakeProvisionOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consignmentCategory: {
      displayName: 'ConsignmentCategory';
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
    orderReference: {
      displayName: 'OrderReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderStatus: {
      displayName: 'OrderStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestedDeliveryDate: {
      displayName: 'RequestedDeliveryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    requestedQuantity: {
      displayName: 'RequestedQuantity';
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
   * Creates a new provision order record from an incoming buyer request, validating required fields and setting initial status to intake.
   */
  export interface Params {
    readonly consignmentCategory: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orderReference: ActionParam.PrimitiveType<'string'>;

    readonly orderStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestedDeliveryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly requestedQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new provision order record from an incoming buyer request, validating required fields and setting initial status to intake.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakeProvisionOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakeProvisionOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new provision order record from an incoming buyer request, validating required fields and setting initial status to intake.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consignmentCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} orderReference
 * @param {ActionParam.PrimitiveType<"string">} [orderStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [requestedDeliveryDate]
 * @param {ActionParam.PrimitiveType<"integer">} requestedQuantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakeProvisionOrder extends ActionDefinition<intakeProvisionOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakeProvisionOrder';
    description: 'Creates a new provision order record from an incoming buyer request, validating required fields and setting initial status to intake.';
    displayName: 'Intake Provision Order';
    modifiedEntities: {
      ProvisionOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: intakeProvisionOrder.ParamsDefinition;
    rid: 'ri.action.intake-provision-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-provision-order';

    signatures: intakeProvisionOrder.Signatures;
  };
  apiName: 'intakeProvisionOrder';
  type: 'action';
  unsanitizedApiName: 'intake-provision-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakeProvisionOrder: intakeProvisionOrder = {
  apiName: 'intakeProvisionOrder',
  type: 'action',
  unsanitizedApiName: 'intake-provision-order',
  osdkMetadata: $osdkMetadata,
};
