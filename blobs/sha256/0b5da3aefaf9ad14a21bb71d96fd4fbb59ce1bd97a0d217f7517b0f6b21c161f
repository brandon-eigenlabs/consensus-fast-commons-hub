---
id: "flp"
title: "Impossibility of Distributed Consensus with One Faulty Process"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: motivates, target: leads/commit-bridge.md }
---

# Impossibility of Distributed Consensus with One Faulty Process

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Michael J. Fischer, Nancy A. Lynch, Michael S. Paterson · 1985 · Journal of the ACM 32(2)

[Primary source](https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf) · [DOI 10.1145/3149.214121](https://doi.org/10.1145/3149.214121) · Source checked 2026-12-15

## Result

Every deterministic protocol for their nontrivial asynchronous consensus problem admits a nondeciding execution even when at most one process may stop.

## Where to check

Theorem 1, page 377.

## Application to ConsensusFast

Test an optimistic branch by delaying the message that makes it decisive. Identify the randomized step that still allows progress when the branch stays inconclusive.

## Limits of the comparison

The theorem concerns deterministic termination and a specific nontriviality condition. ConsensusFast allows randomness and states termination using probabilities at finite logical horizons.

## Questions using this paper

- [Can an early decision survive a partial view?](../leads/commit-bridge.md)

## Concepts

[Lower bounds](../concepts/lower-bounds.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Fallback and locks](../concepts/fallback.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Local knowledge](../concepts/local-knowledge.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
