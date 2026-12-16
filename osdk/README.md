<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-dougaka-kagaku — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-dougaka-kagaku-v1`
- **Display Name**: Dougaka Kagaku Sim-First Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `dougakaKagakuSimPipelineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `dougakaKagakuSimPipelineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `EpisodeTopic` (PK: `entityId`) — A registered science topic for a single episode, defining the subject matter and simulation strategy.
- `EpisodeScript` (PK: `entityId`) — The finalized script artifact for one episode, containing narration segments and embedded numerical claims.
- `NumericalClaim` (PK: `entityId`) — A single numerical assertion within a script, with enforced provenance from sim, constant, or citation sources.
- `SimRun` (PK: `entityId`) — A single kotoba-lang solver execution producing benchmark datoms and numerical results.
- `BenchmarkLedgerEntry` (PK: `entityId`) — An append-only datom recording sim performance and applicability for the kotoba-lang benchmark bench.
- `PublicationGate` (PK: `entityId`) — A deterministic gate requiring all checks green plus explicit owner approval before an episode can be published.
