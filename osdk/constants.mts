export const REPO_FULL_NAME = "cloud-itonami/app-itonami-rig" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-rig-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gftdrigactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRig" as const;
export const ONTOLOGY_DISPLAY_NAME = "GFTD Rig Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the auto-rig generation loop actor that orchestrates bone-skeleton rigging via co-scientist tournament judgment, Murakumo fleet submission, and append-only ledger governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gftd-rig-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RigGenerationJob": "entityId",
  "BoneSkeletonArtifact": "entityId",
  "TournamentRound": "entityId",
  "LedgerEntry": "entityId",
  "GovernorPolicy": "entityId",
  "PersonaProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-rig-generation": {
    "objectType": "RigGenerationJob",
    "primaryKey": "entityId"
  },
  "judge-tournament-round": {
    "objectType": "TournamentRound",
    "primaryKey": "entityId"
  },
  "append-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "register-persona-profile": {
    "objectType": "PersonaProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
