import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleInvoice {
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
    invoiceNumber: {
      displayName: 'InvoiceNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    paymentStatus: {
      displayName: 'PaymentStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    settlementCurrency: {
      displayName: 'SettlementCurrency';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalAmount: {
      displayName: 'TotalAmount';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Generates and records an invoice settlement for a dispatched order, updating payment status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invoiceNumber: ActionParam.PrimitiveType<'string'>;

    readonly paymentStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly settlementCurrency: ActionParam.PrimitiveType<'string'>;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates and records an invoice settlement for a dispatched order, updating payment status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleInvoice.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleInvoice.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates and records an invoice settlement for a dispatched order, updating payment status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} invoiceNumber
 * @param {ActionParam.PrimitiveType<"string">} [paymentStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"string">} settlementCurrency
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleInvoice extends ActionDefinition<settleInvoice.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleInvoice';
    description: 'Generates and records an invoice settlement for a dispatched order, updating payment status.';
    displayName: 'Settle Invoice';
    modifiedEntities: {
      InvoiceSettlement: {
        created: true;
        modified: false;
      };
    };
    parameters: settleInvoice.ParamsDefinition;
    rid: 'ri.action.settle-invoice';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-invoice';

    signatures: settleInvoice.Signatures;
  };
  apiName: 'settleInvoice';
  type: 'action';
  unsanitizedApiName: 'settle-invoice';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleInvoice: settleInvoice = {
  apiName: 'settleInvoice',
  type: 'action',
  unsanitizedApiName: 'settle-invoice',
  osdkMetadata: $osdkMetadata,
};
