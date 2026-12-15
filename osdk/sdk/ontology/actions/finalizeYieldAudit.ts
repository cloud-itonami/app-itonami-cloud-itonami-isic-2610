import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeYieldAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditTimestamp: {
      displayName: 'AuditTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispositionCode: {
      displayName: 'DispositionCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    goodDieCount: {
      displayName: 'GoodDieCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalDieCount: {
      displayName: 'TotalDieCount';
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
    yieldPercent: {
      displayName: 'YieldPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Finalize yield audit for a completed lot, recording yield metrics and disposition.
   */
  export interface Params {
    readonly auditTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispositionCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly goodDieCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly totalDieCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldPercent: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize yield audit for a completed lot, recording yield metrics and disposition.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeYieldAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeYieldAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize yield audit for a completed lot, recording yield metrics and disposition.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [auditTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dispositionCode]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} goodDieCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} totalDieCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} yieldPercent
 */
export interface finalizeYieldAudit extends ActionDefinition<finalizeYieldAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeYieldAudit';
    description: 'Finalize yield audit for a completed lot, recording yield metrics and disposition.';
    displayName: 'Finalize Yield Audit';
    modifiedEntities: {
      YieldAudit: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeYieldAudit.ParamsDefinition;
    rid: 'ri.action.finalize-yield-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-yield-audit';

    signatures: finalizeYieldAudit.Signatures;
  };
  apiName: 'finalizeYieldAudit';
  type: 'action';
  unsanitizedApiName: 'finalize-yield-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeYieldAudit: finalizeYieldAudit = {
  apiName: 'finalizeYieldAudit',
  type: 'action',
  unsanitizedApiName: 'finalize-yield-audit',
  osdkMetadata: $osdkMetadata,
};
