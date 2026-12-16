<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-rig — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-rig-v1`
- **Display Name**: Rig Generation Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `rigActorOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `rigActorOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PersonaProfile` (PK: `entityId`) — Registered persona identity for the rig-actor loop, modeled after the Seki (骨師) rigger persona defined in resources/persona.edn.
- `RigGenerationJob` (PK: `entityId`) — An async Murakumo-backed job that produces a bone skeleton artifact through the durable outer loop (lease/tick/budget pattern).
- `BoneSkeletonArtifact` (PK: `entityId`) — The output artifact of a rig generation job — a bone skeleton with joint ranges suitable for downstream motion and avatar compositing.
- `GovernorPolicy` (PK: `entityId`) — An AssetGovernor policy governing execution mode, egress posture, and admission gates for rig generation jobs.
- `TournamentRound` (PK: `entityId`) — A co-scientist tournament round where multiple rig generation candidates are judged against governor policy constraints.
- `LedgerEntry` (PK: `entityId`) — An append-only ledger entry recording a governance event, consistent with the sealed-intelligence ⊣ independent governor ⊣ append-only ledger containment pattern.
