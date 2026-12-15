export const REPO_FULL_NAME = "cloud-itonami/app-itonami-dougaka-kagaku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-dougaka-kagaku-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dougakakagakuepisodepipeline" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDougakaKagaku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Dougaka Kagaku Episode Pipeline" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the sim-first science-explanation video pipeline that enforces provenance on every numerical claim and gates publication through deterministic checks and human approval." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dougaka-kagaku-episode-pipeline-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EpisodeTopic": "entityId",
  "EpisodeScript": "entityId",
  "NumericalClaim": "entityId",
  "SimRun": "entityId",
  "BenchmarkLedgerEntry": "entityId",
  "PublicationGate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-episode-topic": {
    "objectType": "EpisodeTopic",
    "primaryKey": "entityId"
  },
  "verify-claim-provenance": {
    "objectType": "NumericalClaim",
    "primaryKey": "entityId"
  },
  "execute-sim-run": {
    "objectType": "SimRun",
    "primaryKey": "entityId"
  },
  "approve-publication-gate": {
    "objectType": "PublicationGate",
    "primaryKey": "entityId"
  },
  "finalize-episode-script": {
    "objectType": "EpisodeScript",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
