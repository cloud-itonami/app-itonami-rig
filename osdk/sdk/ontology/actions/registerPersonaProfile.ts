import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPersonaProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    personaMotto: {
      displayName: 'PersonaMotto';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    personaName: {
      displayName: 'PersonaName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    personaRole: {
      displayName: 'PersonaRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Registers a new persona identity (e.g., Seki the rigger) into the ontology with role, motto, and activation state.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly personaMotto: ActionParam.PrimitiveType<'string'>;

    readonly personaName: ActionParam.PrimitiveType<'string'>;

    readonly personaRole: ActionParam.PrimitiveType<'string'>;

    readonly registrationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new persona identity (e.g., Seki the rigger) into the ontology with role, motto, and activation state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPersonaProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPersonaProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new persona identity (e.g., Seki the rigger) into the ontology with role, motto, and activation state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} personaMotto
 * @param {ActionParam.PrimitiveType<"string">} personaName
 * @param {ActionParam.PrimitiveType<"string">} personaRole
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPersonaProfile extends ActionDefinition<registerPersonaProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPersonaProfile';
    description: 'Registers a new persona identity (e.g., Seki the rigger) into the ontology with role, motto, and activation state.';
    displayName: 'Register Persona Profile';
    modifiedEntities: {
      PersonaProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPersonaProfile.ParamsDefinition;
    rid: 'ri.action.register-persona-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-persona-profile';

    signatures: registerPersonaProfile.Signatures;
  };
  apiName: 'registerPersonaProfile';
  type: 'action';
  unsanitizedApiName: 'register-persona-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPersonaProfile: registerPersonaProfile = {
  apiName: 'registerPersonaProfile',
  type: 'action',
  unsanitizedApiName: 'register-persona-profile',
  osdkMetadata: $osdkMetadata,
};
