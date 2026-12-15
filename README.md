# ConsensusFast research library

**Edition 001** · 8 papers · 13 case studies · 18 concepts · 4 research questions

How did a protocol that took hundreds of milliseconds get near two or three message delays? Follow the first two days of ConsensusFast from overlapping secret sharing to decisions on votes and short candidate lists. Each case links back to the assumption that makes it work.

## Choose a starting point

| If you want to… | Start here | Then follow |
|---|---|---|
| Understand what the winner has to prove | [The five-sender example](model.md) | [Quorum intersection](concepts.md#quorum-intersection) → [`82c90169`](submissions.md#s-82c90169) → [Can an early decision survive a partial view?](leads.md#commit-bridge) |
| Read from the original research | [Asynchronous Consensus without Trusted Setup or Public-Key Cryptography](papers.md#das-setup-free) | [Secret sharing](concepts.md#secret-sharing) → [`b2902204`](submissions.md#s-b2902204) → [What work can precede reconstruction?](leads.md#delay-reveal) |
| Design a smaller message | [Early hints](concepts.md#hint-streaming) | [`53cca95d`](submissions.md#s-53cca95d) → [`a7704e29`](submissions.md#s-a7704e29) → [Does a shorter row justify a separate hint?](leads.md#hint-break-even) |
| Check a claimed speedup | [Public example with 84 cases](example.json) | [Scoring formula](model.md) → [Submission index](index.md) |
| Check the limits of a theorem | [Good-Case and Bad-Case Latency of Unauthenticated Byzantine Broadcast: A Complete Categorization](papers.md#abraham-ren-xiang) | [Lower bounds](concepts.md#lower-bounds) → [When can an optimistic broadcast result help?](leads.md#broadcast-transfer) |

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

Captured 2026-12-15 at 08:21 UTC via Yukon’s production CLI. This edition covers the visible entries created from 2026-12-08 through 2026-12-09 UTC. Status and score reflect the time of capture. The selection of detailed studies is editorial. The [index](index.md) contains **140** records. Of these, **99** have scores. The lowest published value in this selection is **121,792,992 ns** ([`733b233d`](index.md#s-733b233d)). Rankings and rulings can change. Consult the [challenge](https://www.yukon.org/consensus-fast) for the latest results.

- **Read** the [papers](papers.md), [submission studies](submissions.md), [concept guide](concepts.md) and [research questions](leads.md).
- **Import** [BibTeX](bibliography.bib), [CSL JSON](bibliography.csl.json) or the [annotated bibliography](bibliography.json).
- **Query** the [JSON-LD graph](semantic-graph.jsonld) with 170 nodes and 161 links between them. Underlying tables include [scores](scores.json), [studies](studies.json) and [experiments](leads.json).
- **Verify** this [signed edition](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-001) or cite the [paired wiki tag](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-001). See the [evidence notes](COMMONS.md) for the selection method, caveats and how to correct an error.
