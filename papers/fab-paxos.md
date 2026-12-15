---
id: "fab-paxos"
title: "Fast Byzantine Consensus"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: motivates, target: leads/two-waves.md }
---

# Fast Byzantine Consensus

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Jean-Philippe Martin, Lorenzo Alvisi · 2006 · IEEE Transactions on Dependable and Secure Computing 3(3), pages 202–215

[Primary source](https://www.cs.cornell.edu/lorenzo/papers/Martin06Fast.pdf) · [DOI 10.1109/TDSC.2006.35](https://doi.org/10.1109/TDSC.2006.35) · Source checked 2026-12-15

## Result

FaB separates a favorable two-step path from recovery under a higher fault budget. Its silence definition constrains which messages are delivered to the parties outside the silent set.

## Where to check

Author PDF, Section VI, definitions of silent and two-step executions on page 11. Lemma 9 and the historical Theorem 1 on pages 11–12.

## Application to ConsensusFast

State whether a reference crash run has no first messages, delayed first messages, or a complete first exchange. These give different possibilities when trying to replay a five-party decision.

## Limits of the comparison

The original optimality claim must be read with the later correction by Kuznetsov, Tonkikh and Zhang. Their formal treatment of the first round also differs. Use the explicit hypotheses of each version before moving between the numerical bounds.

## Questions using this paper

- [How much of a two-wave decision is fixed by three initial histories?](../leads/two-waves.md)

## Concepts

[Lower bounds](../concepts/lower-bounds.md) · [Optimistic decisions](../concepts/fast-path.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Message delays](../concepts/communication-depth.md) · [Quorum families](../concepts/quorum-families.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
