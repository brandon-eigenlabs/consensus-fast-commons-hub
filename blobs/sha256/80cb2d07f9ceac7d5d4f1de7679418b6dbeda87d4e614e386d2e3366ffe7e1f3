---
id: "fast-smr"
title: "Optimality and Trade-Offs in Fast BFT SMR"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: motivates, target: leads/recover-six-from-five.md }
  - { rel: motivates, target: leads/silent-witness.md }
---

# Optimality and Trade-Offs in Fast BFT SMR

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Neil Giridharan, Minh Tung Nguyen, Ittai Abraham, Allen Clement, Natacha Crooks, Pierre Sutra · 2026 · DISC 2026, LIPIcs 397, article 6

[Primary source](https://drops.dagstuhl.de/storage/00lipics/lipics-vol397-disc2026/LIPIcs.DISC.2026.6/LIPIcs.DISC.2026.6.pdf#page=12) · [DOI 10.4230/LIPIcs.DISC.2026.6](https://doi.org/10.4230/LIPIcs.DISC.2026.6) · Source checked 2026-12-15

## Result

After stabilization every correct replica must execute each valid conflict-free command from a correct client within two message delays. For this deterministic replication task Theorem 7 requires at least 5f + 1 replicas. The two outer executions let a faulty group send during the first round before it stops.

## Where to check

DISC 2026, pp. 6:1–6:21. See §2 and Definitions 2–4 on pp. 6:3–6:4, then Theorem 7 and Worlds 1, 5 and 3 on pp. 6:12–6:14.

## Application to ConsensusFast

Draw the first messages from each supposedly silent sender. Then mark the party whose early result has to survive in a second execution. A sender that stops at the first delay can already have influenced every later report.

## Limits of the comparison

The argument uses eventual execution and a common order for two conflicting commands. ConsensusFast selects one proposed value. Its safety proof has no timing assumption and its liveness requirement gives no two-delay deadline for every correct party. The proof therefore supplies no eleven-participant minimum here.

## Questions using this paper

- [Can five reports preserve a decision made from six votes?](../leads/recover-six-from-five.md)
- [Can a single target finish after two exchanges if two other parties withhold?](../leads/silent-witness.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Lower bounds](../concepts/lower-bounds.md) · [Merging executions](../concepts/execution-merging.md) · [Message delays](../concepts/communication-depth.md) · [Network assumptions](../concepts/network-assumptions.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
