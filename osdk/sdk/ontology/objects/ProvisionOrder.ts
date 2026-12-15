import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryVerification } from './RegulatoryVerification.js';
import type { DeliveryDispatch } from './DeliveryDispatch.js';
import type { InvoiceSettlement } from './InvoiceSettlement.js';
import type { CounterpartyRegistry } from './CounterpartyRegistry.js';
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

export namespace ProvisionOrder {
  export type PropertyKeys =
    | 'consignmentCategory'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'orderReference'
    | 'orderStatus'
    | 'requestedDeliveryDate'
    | 'requestedQuantity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly counterparty: $SingleLinkAccessor<CounterpartyRegistry>;
    readonly dispatches: DeliveryDispatch.ObjectSet;
    readonly settlements: InvoiceSettlement.ObjectSet;
    readonly verifications: RegulatoryVerification.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConsignmentCategory'
     */
    readonly consignmentCategory: $PropType['string'] | undefined;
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
     *   display name: 'OrderReference'
     */
    readonly orderReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderStatus'
     */
    readonly orderStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedDeliveryDate'
     */
    readonly requestedDeliveryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedQuantity'
     */
    readonly requestedQuantity: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProvisionOrder, ProvisionOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProvisionOrder.Props = keyof ProvisionOrder.Props,
  > = $Osdk.Instance<ProvisionOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProvisionOrder.Props = keyof ProvisionOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProvisionOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProvisionOrder';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProvisionOrder.ObjectSet;
    props: ProvisionOrder.Props;
    linksType: ProvisionOrder.Links;
    strictProps: ProvisionOrder.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ProvisionOrder';
    description: 'A wholesale order for food, beverages or tobacco consignments received from a downstream buyer.';
    displayName: 'Provision Order';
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
      counterparty: $ObjectMetadata.Link<CounterpartyRegistry, false>;
      dispatches: $ObjectMetadata.Link<DeliveryDispatch, true>;
      settlements: $ObjectMetadata.Link<InvoiceSettlement, true>;
      verifications: $ObjectMetadata.Link<RegulatoryVerification, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConsignmentCategory'
       */
      consignmentCategory: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OrderReference'
       */
      orderReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderStatus'
       */
      orderStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedDeliveryDate'
       */
      requestedDeliveryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedQuantity'
       */
      requestedQuantity: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ProvisionOrder';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProvisionOrder = {
  type: 'object',
  apiName: 'ProvisionOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProvisionOrder',
  },
} satisfies ProvisionOrder & { internalDoNotUseMetadata: { rid: string } } as ProvisionOrder;
