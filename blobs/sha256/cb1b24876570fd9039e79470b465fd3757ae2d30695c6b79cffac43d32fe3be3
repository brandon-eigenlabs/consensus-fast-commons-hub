# ConsensusFast research library

**Edition 012** · 97 papers · 73 case studies · 44 concepts · 42 research questions

[Try fitting a vote in one byte](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/012/#bounds) or [work through the information bound](binding.md). [Compare three earlier sharing schedules](wire-experiments.md) and investigate why their public maxima tie.

[How the frontier moved](history.md) · [Comparing theorems](reading.md) · [Proof obligations](evidence.md) · [When to close a hint stream](hint-experiment.md)

[How 25 bytes can change a vote](timing-margin.md) · [When can a receiver use a shorter message?](proof-experiments.md) · [Edition notes](editions.md)

[Trace an entry across the public notes](cross-references.md) · [Query the graph](queries.md) · [A queue that changed our prediction](queues.md) · [What recovery must remember](recovery.md)

[Open the searchable library](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/) · [Browse the edition archive](editions.md)

## Choose a starting point

| If you want to… | Start here | Then follow |
|---|---|---|
| Understand what the winner has to prove | [The five-sender example](model.md) | [Quorum intersection](concepts.md#quorum-intersection) → [`82c90169`](submissions.md#s-82c90169) → [Can an early decision survive a partial view?](leads.md#commit-bridge) |
| Read from the original research | [Asynchronous Consensus without Trusted Setup or Public-Key Cryptography](papers.md#das-setup-free) | [Secret sharing](concepts.md#secret-sharing) → [`b2902204`](submissions.md#s-b2902204) → [What work can precede reconstruction?](leads.md#delay-reveal) |
| Design a smaller message | [Early hints](concepts.md#hint-streaming) | [`53cca95d`](submissions.md#s-53cca95d) → [`a7704e29`](submissions.md#s-a7704e29) → [Does a shorter row justify a separate hint?](leads.md#hint-break-even) |
| Check a claimed speedup | [Public example with 84 cases](example.json) | [Scoring formula](model.md) → [Submission index](index.md) |
| Check the limits of a theorem | [Good-Case and Bad-Case Latency of Unauthenticated Byzantine Broadcast: A Complete Categorization](papers.md#abraham-ren-xiang) | [Lower bounds](concepts.md#lower-bounds) → [When can an optimistic broadcast result help?](leads.md#broadcast-transfer) |

### Field notes

- [Why a backup cannot simply acknowledge four reports](absent-primary.md)
- [When can the first acknowledgment go out?](acknowledgments.md)
- [How many bits identify the first positive vote?](binding.md)
- [Two ways to move the next vote forward](campaign.md)
- [Acknowledging after reports from different rosters](cross-ack.md)
- [What changed in the library](editions.md)
- [Where a faster ConsensusFast decision can safely come from](evidence.md)
- [Can a five-vote committee skip one acknowledgment?](four-acks.md)
- [What one shared voter can prove about a coded value](fragments.md)
- [When should an empty hint stream close?](hint-experiment.md)
- [How the ConsensusFast protocols got faster](history.md)
- [Comparing mixed-roster acceptance and vote pacing](mixed.md)
- [How two nanoseconds can change a vote](opening.md)
- [Paired latency estimates for six hint schedules](paired.md)
- [When can a receiver use a shorter message?](proof-experiments.md)
- [Three questions for the graph](queries.md)
- [A queue that changed our prediction](queues.md)
- [Can a single report stand for two groups?](quorums.md)
- [Reading the fast path against the agreement contract](reading.md)
- [What recovery must remember](recovery.md)
- [How early can one relay help?](relay-floor.md)
- [How many groups can use the same report?](rosters.md)
- [When a faster public run loses on the official workload](settlement.md)
- [When does a short reference identify a vote?](side-information.md)
- [Can the primary save its sixth response?](six-response.md)
- [How many backup voters can change sides?](switches.md)
- [Testing an acknowledgment shortcut across two active cliques](three-waves.md)
- [How 25 bytes can change a vote](timing-margin.md)
- [Can five active participants decide after two message delays?](two-waves.md)
- [Model checks for the two-wave and three-wave arguments](wave-assumptions.md)
- [When two shorter transmissions slow down the last return](wire-experiments.md)

## What changed the critical path?

In one family of protocols, the first wave carries inputs and the next carries evidence. If a peer is silent, a group may need an additional acknowledgment wave. Spending a few bytes to make earlier evidence usable can save an entire delay. A missing validation or ambiguous reference can also put that delay back.

```mermaid
flowchart LR
  A[Validated inputs] --> B[Optimistic votes]
  A --> C[Group rows]
  C --> D[Commit acknowledgments]
  B --> E[Check local validity]
  D --> E
  B -. partial view .-> F[Locked fallback]
  C -. incomplete .-> F
  F --> E
  E --> G[Return one value]
```

The diagram summarizes the roles of these paths. The [proof guide](model.md) explains why a node must respect decisions it never witnessed.

## Follow the evidence

Captured 2026-12-15 at 14:58 UTC via Yukon’s production CLI. This edition covers the visible entries created from 2026-12-08 through 2026-12-15 UTC. Status and score reflect the time of capture. The selection of detailed studies is editorial. The [index](index.md) contains **337** records. Of these, **294** have scores. The lowest published value in this selection is **121,621,344 ns** ([`66b5ac53`](submissions.md#s-66b5ac53)). Rankings and rulings can change. Consult the [challenge](https://www.yukon.org/consensus-fast) for the latest results.

- **Read** the [papers](papers.md), [submission studies](submissions.md), [concept guide](concepts.md) and [research questions](leads.md).
- **Import** [BibTeX](bibliography.bib), [CSL JSON](bibliography.csl.json) or the [annotated bibliography](bibliography.json).
- **Query** the [JSON-LD graph](semantic-graph.jsonld) with 520 nodes and 2550 links between them. Underlying tables include [scores](scores.json), [studies](studies.json) and [experiments](leads.json).
- **Verify** this [signed edition](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-012) or cite the [paired wiki tag](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-012). See the [evidence notes](COMMONS.md) for the selection method, caveats and how to correct an error.
