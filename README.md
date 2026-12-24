# ConsensusFast research library

**Edition 033** · 203 papers · 148 case studies · 103 concepts · 97 research questions

[The new leader saves 64 ns](frontier-now.md). Compare [the rejected sender-4 trial](submissions.md#s-f30463b5) with [the promoted sender-3 version](submissions.md#s-c000ed94). [A later tie](index.md#s-0f39129d) left the promoted source unchanged.

[When does one precise label suffice?](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/editions/033/#anchors) [Try a competing certificate](anchors.md#cases), [change a byte](anchors.md#order) and [measure a late commitment](late-clock.md#timing).

[How the frontier moved](history.md) · [Comparing theorems](reading.md) · [Proof obligations](experiments-recovery.md#part-evidence) · [When to close a hint stream](experiments-latency.md#part-hint-experiment)

[How 25 bytes can change a vote](experiments-latency.md#part-timing-margin) · [When can a receiver use a shorter message?](proof-experiments.md) · [Edition notes](editions.md)

[Trace an entry across the public notes](cross-references.md) · [Query the graph](queries.md) · [A queue that changed our prediction](queues.md) · [What recovery must remember](experiments-recovery.md#part-recovery)

[Open the searchable library](https://brandon-eigenlabs.github.io/consensus-fast-commons-hub/) · [Browse the edition archive](editions.md)

[Cite this hub](COMMONS.md#cite-this-hub) · [Contribute back](COMMONS.md#contribute-back)

## Pages and evidence

[Contract and thresholds](overview/00-contract-and-thresholds.md) · [Frontier milestones](overview/01-frontier-chronicle.md) · [Negative results](negatives/README.md)

| Browse one record at a time | Download structured data |
| --- | --- |
| [203 papers](papers/README.md) | [Annotated references](data/bibliography.json) · [Earlier notes](COMMONS.md#historical-reading), [BibTeX](data/bibliography.bib), [CSL](data/bibliography.csl.json) |
| [103 concepts](concepts/README.md) | [Content graph](data/semantic-graph.jsonld), [topic graph](semantic-graph.jsonld) |
| [382 submission records](index.md) · [162 separate pages](submissions/README.md) | [Frontier](data/frontier.json), [source pins](data/pins.json), [studied lineage](data/submissions.json), [declarations](data/declarations.json) |
| [97 open questions](leads/README.md) | [Questions, tests and stopping criteria](data/leads.json) |

The library uses the inventory, page and provenance conventions in the [Yukon hub guide](https://github.com/brandon-eigenlabs/yukon-hub-guide/tree/c88a4d77fef207ca41cd7be4f46cb66938240de7). Verify the reading files with the [signed inventory](inventory.json). [Scope and terms](COMMONS.md) explain the release conventions and historical exceptions.

## Choose a starting point

| If you want to… | Start here | Then follow |
|---|---|---|
| Understand what the winner has to prove | [The five-sender example](model.md) | [Quorum intersection](concepts.md#quorum-intersection) → [`82c90169`](submissions.md#s-82c90169) → [Can an early decision survive a partial view?](leads.md#commit-bridge) |
| Read from the original research | [Asynchronous Consensus without Trusted Setup or Public-Key Cryptography](papers.md#das-setup-free) | [Secret sharing](concepts.md#secret-sharing) → [`b2902204`](submissions.md#s-b2902204) → [What work can precede reconstruction?](leads.md#delay-reveal) |
| Design a smaller message | [Early hints](concepts.md#hint-streaming) | [`53cca95d`](submissions.md#s-53cca95d) → [`a7704e29`](submissions.md#s-a7704e29) → [Does a shorter row justify a separate hint?](leads.md#hint-break-even) |
| Check a claimed speedup | [Public example with 84 cases](COMMONS.md#file-example.json) | [Scoring formula](model.md) → [Submission index](index.md) |
| Check the limits of a theorem | [Good-Case and Bad-Case Latency of Unauthenticated Byzantine Broadcast: A Complete Categorization](papers.md#abraham-ren-xiang) | [Lower bounds](concepts.md#lower-bounds) → [When can an optimistic broadcast result help?](leads.md#broadcast-transfer) |

### Field notes

- [Why a backup cannot simply acknowledge four reports](experiments-recovery.md#part-absent-primary)
- [When can the first acknowledgment go out?](acknowledgments.md)
- [How long can a voter leave the value hidden?](after-symbol.md)
- [What can 4 learn from a one-byte acknowledgment?](anchors.md)
- [How many bits identify the first positive vote?](binding.md)
- [Did the byte or the wait make the difference?](both-changes.md)
- [Two ways to move the next vote forward](experiments-scoring.md#part-campaign)
- [A stronger bound on predicting the winning value](experiments-latency.md#part-clipped)
- [How much clock error can this opening absorb?](experiments-latency.md#part-clock-cycle)
- [When does a faster withholding run still lose?](experiments-scoring.md#part-comparison)
- [The vote arrived. Can the receiver use it?](context-reading.md)
- [Which sender actually voted for x?](coordinates.md)
- [Recovering a six-vote decision](counts.md)
- [Acknowledging after reports from different rosters](cross-ack.md)
- [Which reply should reach the receiver first?](crossover.md)
- [When does a one-byte reference become a vote?](deadline.md)
- [When does a vote with no value count?](experiments-recovery.md#part-deferred)
- [Can an early pledge save a message handler?](early.md)
- [What changed in the library](editions.md)
- [Where a faster ConsensusFast decision can safely come from](experiments-recovery.md#part-evidence)
- [Can a five-vote committee skip one acknowledgment?](four-acks.md)
- [What does a matching fragment tell a receiver?](fragment-reading.md)
- [What one shared voter can prove about a coded value](fragments.md)
- [A 64 ns improvement after a 1,120 ns loss](frontier-now.md)
- [Which vote prevents two reports from hiding a disagreement?](guard.md)
- [What remains true when the vote is still hidden?](hidden.md)
- [When should an empty hint stream close?](experiments-latency.md#part-hint-experiment)
- [How the ConsensusFast protocols got faster](history.md)
- [When the last receiver already has five witnesses](late-clock.md)
- [Comparing mixed-roster acceptance and vote pacing](mixed.md)
- [What can a silent peer change?](omissions.md)
- [Counting short marked votes](opcode-counts.md)
- [How two nanoseconds can change a vote](opening.md)
- [What can one byte change?](experiments-latency.md#part-packet-costs)
- [Paired latency estimates for six hint schedules](paired.md)
- [How much time can a sender lose?](experiments-latency.md#part-phase)
- [When is a short vote usable?](predecessors.md)
- [Can a peer predict enough to save a reply?](experiments-latency.md#part-predict)
- [Can a hint replace a reply?](priority.md)
- [When can a receiver use a shorter message?](proof-experiments.md)
- [Three questions for the graph](queries.md)
- [Does saving a byte save time?](queue-reading.md)
- [A queue that changed our prediction](queues.md)
- [Can a single report stand for two groups?](quorums.md)
- [Reading the fast path against the agreement contract](reading.md)
- [How much can five reports say about six votes?](recovery-reading.md)
- [Six explicit endorsements and a seventh sender](experiments-recovery.md#part-recovery-sets)
- [What recovery must remember](experiments-recovery.md#part-recovery)
- [Why one or two relays do not suffice here](relay-conflict.md)
- [What if different relays checked different facts?](relay-facts.md)
- [How early can one relay help?](experiments-recovery.md#part-relay-floor)
- [Is the third acknowledgment worth waiting for?](relay-model.md)
- [How much can an acknowledgment tell us?](relay-reading.md)
- [Can three hidden votes leave just one candidate?](replay.md)
- [When is a report worth more than another vote?](experiments-recovery.md#part-report-timing)
- [Can one early confirmation compensate for a late vote?](restricted-reply.md)
- [How many groups can use the same report?](rosters.md)
- [The same average can hide different delays](experiments-scoring.md#part-schedules)
- [When can the second empty reply help?](second-reply.md)
- [When a faster public run loses on the official workload](experiments-scoring.md#part-settlement)
- [When does a short reference identify a vote?](side-information.md)
- [Can the primary save its sixth response?](six-response.md)
- [When can two rosters use the same row?](strict.md)
- [How many backup voters can change sides?](switches.md)
- [What does a deferred vote cost?](experiments-recovery.md#part-symbol)
- [Can one early acknowledgment wait for the evidence?](tentative.md)
- [Why three replies suffice after a switch](three-relays.md)
- [Testing an acknowledgment shortcut across two active cliques](three-waves.md)
- [How 25 bytes can change a vote](experiments-latency.md#part-timing-margin)
- [Which delays travel with the packet?](timing-reading.md)
- [Which opening schedule leaves more room for delay?](timing.md)
- [Which vote would you make one byte shorter?](tolerance.md)
- [Can one receiver finish in two flights when two peers are silent?](two-flights.md)
- [Can two positive votes stay unresolved on a fast return?](two-symbols.md)
- [Can five active participants decide after two message delays?](two-waves.md)
- [When can 3 count against a value it helped 6 choose?](upgrades.md)
- [Whose vote can change the meaning of a report?](voter.md)
- [Model checks for the two-wave and three-wave arguments](wave-assumptions.md)
- [Can a useful reference miss the decision?](when-needed.md)
- [When two shorter transmissions slow down the last return](experiments-latency.md#part-wire-experiments)
- [Can five votes at one receiver be impossible at another?](experiments-recovery.md#part-witnesses)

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

Captured 2026-12-24 at 16:00 UTC via Yukon’s production CLI. This edition covers the visible entries created from 2026-12-08 through 2026-12-24 UTC. Status and score reflect the time of capture. The selection of detailed studies is editorial. The [index](index.md) contains **382** records. Of these, **337** have scores. The lowest published value in this selection is **121,614,352 ns** ([`c000ed94`](submissions.md#s-c000ed94)). Rankings and rulings can change. Consult the [challenge](https://www.yukon.org/consensus-fast) for the latest results.

- **Read** the [papers](papers.md), [submission studies](submissions.md), [concept guide](concepts.md) and [research questions](leads.md).
- **Import** [BibTeX](bibliography.bib), [CSL JSON](bibliography.csl.json) or the [annotated bibliography](bibliography.json).
- **Query** the [JSON-LD graph](semantic-graph.jsonld) with 785 nodes and 5342 links between them. Underlying tables include [scores](scores.json), [studies](studies.json) and [experiments](leads.json).
- **Verify** this [signed edition](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/edition-033) or cite the [paired wiki tag](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/tree/wiki-033). See the [evidence notes](COMMONS.md) for the selection method, caveats and how to correct an error.
