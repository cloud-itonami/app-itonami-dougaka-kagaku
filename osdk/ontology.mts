import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEpisodeTopic = defineObject({
  apiName: "EpisodeTopic",
  displayName: "Episode Topic",
  pluralDisplayName: "Episode Topics",
  description: "A registered science topic for a single episode, defining the subject matter and simulation strategy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topicTitle: str(),
    simStrategy: str(),
    registeredAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEpisodeScript = defineObject({
  apiName: "EpisodeScript",
  displayName: "Episode Script",
  pluralDisplayName: "Episode Scripts",
  description: "The finalized script artifact for one episode, containing narration segments and embedded numerical claims.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scriptVersion: int(),
    finalizedAt: ts(),
    isFinalized: bool(),
    totalDurationSeconds: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNumericalClaim = defineObject({
  apiName: "NumericalClaim",
  displayName: "Numerical Claim",
  pluralDisplayName: "Numerical Claims",
  description: "A single numerical assertion within a script, with enforced provenance from sim, constant, or citation sources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimValue: dbl(),
    claimUnit: str(),
    provenanceType: str(),
    verifiedBy: str(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimRun = defineObject({
  apiName: "SimRun",
  displayName: "Simulation Run",
  pluralDisplayName: "Simulation Runs",
  description: "A single kotoba-lang solver execution producing benchmark datoms and numerical results.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    solverStack: str(),
    startedAt: ts(),
    completedAt: ts(),
    relativeErrorPercent: dbl(),
    isCompleted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBenchmarkLedgerEntry = defineObject({
  apiName: "BenchmarkLedgerEntry",
  displayName: "Benchmark Ledger Entry",
  pluralDisplayName: "Benchmark Ledger Entrys",
  description: "An append-only datom recording sim performance and applicability for the kotoba-lang benchmark bench.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    solverName: str(),
    wallTimeSeconds: dbl(),
    peakMemoryMb: dbl(),
    applicabilityScore: dbl(),
    recordedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationGate = defineObject({
  apiName: "PublicationGate",
  displayName: "Publication Gate",
  pluralDisplayName: "Publication Gates",
  description: "A deterministic gate requiring all checks green plus explicit owner approval before an episode can be published.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    allChecksGreen: bool(),
    ownerApproved: bool(),
    approvedAt: ts(),
    gateStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkClaimProvenanceFromRun = defineLink({
  apiName: "claimProvenanceFromRun",
  one: {
    object: objNumericalClaim,
    metadata: {
      apiName: "sourceRuns",
      displayName: "sourceRuns",
      pluralDisplayName: "sourceRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSimRun,
    metadata: {
      apiName: "claim",
      displayName: "claim",
      pluralDisplayName: "claim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSimRunRecordedInLedger = defineLink({
  apiName: "simRunRecordedInLedger",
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

export const linkTopicGatedForPublication = defineLink({
  apiName: "topicGatedForPublication",
  one: {
    object: objEpisodeTopic,
    metadata: {
      apiName: "gates",
      displayName: "gates",
      pluralDisplayName: "gates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationGate,
    metadata: {
      apiName: "topic",
      displayName: "topic",
      pluralDisplayName: "topic",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "dougakaKagakuSimPipelineToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "dougakaKagakuSimPipelineGovernedRecords",
      displayName: "dougakaKagakuSimPipelineGovernedRecords",
      pluralDisplayName: "dougakaKagakuSimPipelineGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEpisodeTopic,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "dougakaKagakuSimPipelineToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "dougakaKagakuSimPipelineDomainItems",
      displayName: "dougakaKagakuSimPipelineDomainItems",
      pluralDisplayName: "dougakaKagakuSimPipelineDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEpisodeTopic,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterEpisodeTopic = defineCreateObjectAction({
  objectType: objEpisodeTopic,
  apiName: "register-episode-topic",
  displayName: "Register Episode Topic",
  description: "Registers a new science topic into the pipeline with its sim strategy and activates it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    topicTitle: reqStr(),
    simStrategy: reqStr(),
    registeredAt: reqTs(),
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
  description: "Marks the script as finalized, incrementing version and recording the finalization timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scriptVersion: reqInt(),
    finalizedAt: reqTs(),
    isFinalized: reqBool(),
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
  displayName: "Execute Sim Run",
  description: "Initiates a kotoba-lang solver execution and tracks its lifecycle from start to completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    solverStack: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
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
  description: "Checks that a numerical claim's value matches its provenance source within the 2% relative error bound.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimValue: reqDbl(),
    claimUnit: reqStr(),
    provenanceType: reqStr(),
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
  description: "Records explicit owner approval on the publication gate, enabling the final publish step.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    allChecksGreen: reqBool(),
    ownerApproved: reqBool(),
    approvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
