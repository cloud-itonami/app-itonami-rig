import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-rig under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRigGenerationJob = defineObject({
  apiName: "RigGenerationJob",
  displayName: "Rig Generation Job",
  pluralDisplayName: "Rig Generation Jobs",
  description: "A single rig-generation task submitted to the Murakumo fleet for async bone-skeleton synthesis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    presetPoolId: str(),
    submissionTimestamp: ts(),
    status: str(),
    retryCount: int(),
    isTerminal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBoneSkeletonArtifact = defineObject({
  apiName: "BoneSkeletonArtifact",
  displayName: "Bone Skeleton Artifact",
  pluralDisplayName: "Bone Skeleton Artifacts",
  description: "A generated bone-skeleton rig artifact produced by the Murakumo fleet, representing the structural joint hierarchy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jointCount: int(),
    rangeOfMotionScore: dbl(),
    generationTimestamp: ts(),
    sourceJobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTournamentRound = defineObject({
  apiName: "TournamentRound",
  displayName: "Tournament Round",
  pluralDisplayName: "Tournament Rounds",
  description: "A single round in the co-scientist tournament where candidate rigs are judged by the Judge persona.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roundNumber: int(),
    candidateCount: int(),
    startedAt: ts(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An append-only immutable record in the governance ledger tracking state transitions and decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    eventType: str(),
    recordedAt: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A configuration policy enforced by the AssetGovernor to constrain rig generation parameters and budget allocation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    maxConcurrentJobs: int(),
    budgetCeiling: dbl(),
    isActive: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPersonaProfile = defineObject({
  apiName: "PersonaProfile",
  displayName: "Persona Profile",
  pluralDisplayName: "Persona Profiles",
  description: "A persona definition (e.g., Seki the rigger) that governs the behavioral constraints and aesthetic philosophy of the rig actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    personaName: str(),
    roleDescription: str(),
    philosophyText: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducedSkeleton = defineLink({
  apiName: "producedSkeleton",
  one: {
    object: objRigGenerationJob,
    metadata: {
      apiName: "producedSkeletons",
      displayName: "producedSkeletons",
      pluralDisplayName: "producedSkeletons",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoneSkeletonArtifact,
    metadata: {
      apiName: "producingJob",
      displayName: "producingJob",
      pluralDisplayName: "producingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvaluatedInRound = defineLink({
  apiName: "evaluatedInRound",
  one: {
    object: objBoneSkeletonArtifact,
    metadata: {
      apiName: "evaluatedInRounds",
      displayName: "evaluatedInRounds",
      pluralDisplayName: "evaluatedInRounds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTournamentRound,
    metadata: {
      apiName: "roundCandidates",
      displayName: "roundCandidates",
      pluralDisplayName: "roundCandidates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordedInLedger = defineLink({
  apiName: "recordedInLedger",
  one: {
    object: objTournamentRound,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "sourceRound",
      displayName: "sourceRound",
      pluralDisplayName: "sourceRound",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByPolicy = defineLink({
  apiName: "governedByPolicy",
  one: {
    object: objRigGenerationJob,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedJobs",
      displayName: "governedJobs",
      pluralDisplayName: "governedJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInhabitsPersona = defineLink({
  apiName: "inhabitsPersona",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "inhabitingPersonas",
      displayName: "inhabitingPersonas",
      pluralDisplayName: "inhabitingPersonas",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPersonaProfile,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitRigGeneration = defineCreateObjectAction({
  objectType: objRigGenerationJob,
  apiName: "submit-rig-generation",
  displayName: "Submit Rig Generation",
  description: "Creates a new RigGenerationJob and submits it to the Murakumo fleet for async bone-skeleton synthesis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    presetPoolId: reqStr(),
    submissionTimestamp: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionJudgeTournamentRound = defineCreateObjectAction({
  objectType: objTournamentRound,
  apiName: "judge-tournament-round",
  displayName: "Judge Tournament Round",
  description: "Triggers the Judge persona to evaluate all candidate BoneSkeletonArtifacts in the current tournament round.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roundNumber: reqInt(),
    candidateCount: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "append-ledger-entry",
  displayName: "Append Ledger Entry",
  description: "Appends a new immutable entry to the governance ledger recording a state transition or decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entrySequence: reqInt(),
    eventType: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Sets a GovernorPolicy to active state, enforcing its constraints on concurrent jobs and budget.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    maxConcurrentJobs: reqInt(),
    budgetCeiling: reqDbl(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPersonaProfile = defineCreateObjectAction({
  objectType: objPersonaProfile,
  apiName: "register-persona-profile",
  displayName: "Register Persona Profile",
  description: "Registers a new persona definition with its role, philosophy, and behavioral constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    personaName: reqStr(),
    roleDescription: reqStr(),
    philosophyText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
