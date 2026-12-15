---
id: "crusader-rounds"
title: "On the Round Complexity of Asynchronous Crusader Agreement"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/split-brain.md }
  - { rel: motivates, target: leads/sender-mask.md }
  - { rel: motivates, target: leads/binding-prefix.md }
---

# On the Round Complexity of Asynchronous Crusader Agreement

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ittai Abraham, Naama Ben-David, Gilad Stern, Sravya Yandamuri · 2024 · OPODIS 2023, LIPIcs 286

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2023.29) · [DOI 10.4230/LIPIcs.OPODIS.2023.29](https://doi.org/10.4230/LIPIcs.OPODIS.2023.29) · Source checked 2026-12-15

## Result

In the range 3f + 1 ≤ n ≤ 4f, Byzantine binary crusader agreement without public-key infrastructure cannot finish in two rounds in all executions. The authors also give a three-round binding construction for seven parties and two faults, using reports about who forwarded which input.

## Where to check

Definitions 5, 6 and 8, Theorem 3 and Section 4, Algorithm 2. The binding proof for the small configurations is deferred to the full version.

## Application to ConsensusFast

Test how far two mutually consistent local reports constrain a third participant’s history. In a mixed vote and row certificate, trace each report back to what its sender actually observed, including the possibility of different first messages from a faulty peer.

## Limits of the comparison

Crusader agreement permits an empty result but requires a unanimous honest bit to prevail. The paper defines its own rounds and FIFO channels. The bound leaves room for faster conditional decisions with a slower recovery path.

## Questions using this paper

- [Can an incremental sender mask preserve every certificate choice?](../leads/sender-mask.md)
- [At which event does a single recovery value become inevitable?](../leads/binding-prefix.md)

## Concepts

[Lower bounds](../concepts/lower-bounds.md) · [Optimistic decisions](../concepts/fast-path.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Split-brain behavior](../concepts/split-brain.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
