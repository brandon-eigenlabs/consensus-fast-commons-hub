---
id: "fast-byzantine-consensus"
title: "Revisiting Optimal Resilience of Fast Byzantine Consensus"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/recovery-threshold.md }
  - { rel: motivates, target: leads/fast-rbc.md }
  - { rel: motivates, target: leads/two-waves.md }
  - { rel: motivates, target: leads/recover-six-from-five.md }
  - { rel: motivates, target: leads/silent-witness.md }
---

# Revisiting Optimal Resilience of Fast Byzantine Consensus

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Petr Kuznetsov, Andrei Tonkikh, Yan X. Zhang · 2021 · ACM PODC 2021

[Primary source](https://arxiv.org/abs/2102.12825) · [DOI 10.1145/3465084.3467924](https://doi.org/10.1145/3465084.3467924) · Source checked 2026-12-15

## Result

For a protocol tolerating f faults with a two-message-delay path through t faults in the authors’ fast executions, the tight size is 3f + 2t − 1 for 1 ≤ t ≤ f when proposers can also be acceptors.

## Where to check

Extended version, Sections 1.2, 2 and 4, especially the separate-role case in Section 4.4.

## Application to ConsensusFast

Substituting f = 2 gives seven participants for t = 1 and nine for t = 2. Examine how a later leader accounts for evidence that only a subset observed on the fast path.

## Limits of the comparison

The construction uses signatures and a partially synchronous leader model. Neither the lower bound’s execution class nor the paper’s validity rules coincide with the frozen asynchronous challenge.

## Questions using this paper

- [Does the broadcast optimism budget transfer?](../leads/fast-rbc.md)
- [How much of a two-wave decision is fixed by three initial histories?](../leads/two-waves.md)
- [Can five reports preserve a decision made from six votes?](../leads/recover-six-from-five.md)
- [Can a single target finish after two exchanges if two other parties withhold?](../leads/silent-witness.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Lower bounds](../concepts/lower-bounds.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Threshold for recovering a prior decision](../concepts/recovery-threshold.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
