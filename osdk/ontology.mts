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
  description: "Common governed interface for cloud-itonami/app-itonami-dougaka-kagaku under ADR-2608130100 and ADR-0093.",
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

export const objEpisodeTopic = defineObject({
  apiName: "EpisodeTopic",
  displayName: "Episode Topic",
  pluralDisplayName: "Episode Topics",
  description: "A single science topic (e.g. double-pendulum, hyperloop-drag) that drives one episode of the channel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topicSlug: str(),
    displayName: str(),
    category: str(),
    simStackUsed: str(),
    isPublished: bool(),
    lastReviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEpisodeScript = defineObject({
  apiName: "EpisodeScript",
  displayName: "Episode Script",
  pluralDisplayName: "Episode Scripts",
  description: "The L/R dialogue script for one episode, containing every numerical claim with mandatory provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scriptSlug: str(),
    dialogueLines: int(),
    claimCount: int(),
    allClaimsVerified: bool(),
    draftedAt: ts(),
    finalizedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNumericalClaim = defineObject({
  apiName: "NumericalClaim",
  displayName: "Numerical Claim",
  pluralDisplayName: "Numerical Claims",
  description: "A single numerical assertion within a script, with enforced provenance from sim, constant, or citation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimId: str(),
    provenanceKind: str(),
    claimedValue: dbl(),
    claimedUnit: str(),
    verifiedValue: dbl(),
    relativeError: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimRun = defineObject({
  apiName: "SimRun",
  displayName: "Simulation Run",
  pluralDisplayName: "Simulation Runs",
  description: "A single execution of a kotoba-lang solver (CFD, structural, orbital, numerical) producing benchmark datoms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    solverModule: str(),
    wallClockSeconds: dbl(),
    datomCount: int(),
    converged: bool(),
    executedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBenchmarkLedgerEntry = defineObject({
  apiName: "BenchmarkLedgerEntry",
  displayName: "Benchmark Ledger Entry",
  pluralDisplayName: "Benchmark Ledger Entrys",
  description: "An append-only datom recording sim performance and applicability for the kotoba-lang 3D sim stack.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerId: str(),
    solverModule: str(),
    meshSize: int(),
    throughputPerSecond: dbl(),
    accuracyScore: dbl(),
    applicable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationGate = defineObject({
  apiName: "PublicationGate",
  displayName: "Publication Gate",
  pluralDisplayName: "Publication Gates",
  description: "The deterministic gate that must pass (all checks green plus human approval) before an episode can be published.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateId: str(),
    allChecksGreen: bool(),
    humanApproved: bool(),
    approvedBy: str(),
    approvedAt: ts(),
    blockedReason: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTopicHasScript = defineLink({
  apiName: "topicHasScript",
  one: {
    object: objEpisodeTopic,
    metadata: {
      apiName: "scripts",
      displayName: "scripts",
      pluralDisplayName: "scripts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEpisodeScript,
    metadata: {
      apiName: "topic",
      displayName: "topic",
      pluralDisplayName: "topic",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScriptContainsClaim = defineLink({
  apiName: "scriptContainsClaim",
  one: {
    object: objEpisodeScript,
    metadata: {
      apiName: "claims",
      displayName: "claims",
      pluralDisplayName: "claims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNumericalClaim,
    metadata: {
      apiName: "script",
      displayName: "script",
      pluralDisplayName: "script",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSimRunProducesDatom = defineLink({
  apiName: "simRunProducesDatom",
  one: {
    object: objSimRun,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBenchmarkLedgerEntry,
    metadata: {
      apiName: "simRun",
      displayName: "simRun",
      pluralDisplayName: "simRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTopicRequiresSimRun = defineLink({
  apiName: "topicRequiresSimRun",
  one: {
    object: objEpisodeTopic,
    metadata: {
      apiName: "simRuns",
      displayName: "simRuns",
      pluralDisplayName: "simRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSimRun,
    metadata: {
      apiName: "topic",
      displayName: "topic",
      pluralDisplayName: "topic",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScriptGatedByPublication = defineLink({
  apiName: "scriptGatedByPublication",
  one: {
    object: objEpisodeScript,
    metadata: {
      apiName: "publicationGates",
      displayName: "publicationGates",
      pluralDisplayName: "publicationGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationGate,
    metadata: {
      apiName: "script",
      displayName: "script",
      pluralDisplayName: "script",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterEpisodeTopic = defineCreateObjectAction({
  objectType: objEpisodeTopic,
  apiName: "register-episode-topic",
  displayName: "Register Episode Topic",
  description: "Create a new episode topic record with slug, category, and planned sim stack.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    topicSlug: reqStr(),
    displayName: reqStr(),
    category: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyClaimProvenance = defineCreateObjectAction({
  objectType: objNumericalClaim,
  apiName: "verify-claim-provenance",
  displayName: "Verify Claim Provenance",
  description: "Run the provenance check (sim value match ≤2%, constant exact match, or citation human-verified) and set isVerified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimId: reqStr(),
    provenanceKind: reqStr(),
    claimedValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteSimRun = defineCreateObjectAction({
  objectType: objSimRun,
  apiName: "execute-sim-run",
  displayName: "Execute Simulation Run",
  description: "Dispatch a kotoba-lang solver for the given topic and record wall-clock time, datom count, and convergence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    solverModule: reqStr(),
    wallClockSeconds: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApprovePublicationGate = defineCreateObjectAction({
  objectType: objPublicationGate,
  apiName: "approve-publication-gate",
  displayName: "Approve Publication Gate",
  description: "Record explicit human approval of the publication gate, setting humanApproved and approvedBy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateId: reqStr(),
    allChecksGreen: reqBool(),
    humanApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeEpisodeScript = defineCreateObjectAction({
  objectType: objEpisodeScript,
  apiName: "finalize-episode-script",
  displayName: "Finalize Episode Script",
  description: "Mark the script as finalized, requiring allClaimsVerified to be true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scriptSlug: reqStr(),
    dialogueLines: reqInt(),
    claimCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
