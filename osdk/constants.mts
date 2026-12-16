export const REPO_FULL_NAME = "cloud-itonami/app-itonami-rig" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-rig-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.rigactorontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRig" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rig Generation Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the gftd-rig-actor auto-rig generation loop, covering persona profiles, rig generation jobs, bone skeleton artifacts, governor policies, tournament rounds, and append-only ledger" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "rigActorOntologyToRepositoryAnchor",
    "fromObject": "PersonaProfile",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "rigActorOntologyToCanonicalParent",
    "fromObject": "PersonaProfile",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/rig-actor-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PersonaProfile": "entityId",
  "RigGenerationJob": "entityId",
  "BoneSkeletonArtifact": "entityId",
  "GovernorPolicy": "entityId",
  "TournamentRound": "entityId",
  "LedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-persona-profile": {
    "objectType": "PersonaProfile",
    "primaryKey": "entityId"
  },
  "submit-rig-generation": {
    "objectType": "RigGenerationJob",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "judge-tournament-round": {
    "objectType": "TournamentRound",
    "primaryKey": "entityId"
  },
  "append-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
