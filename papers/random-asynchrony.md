---
id: "random-asynchrony"
title: "Byzantine Consensus in the Random Asynchronous Model"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: motivates, target: leads/pace-counterfactual.md }
  - { rel: motivates, target: leads/trailer-window.md }
  - { rel: motivates, target: leads/callback-order.md }
---

# Byzantine Consensus in the Random Asynchronous Model

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

George Danezis, Jovan Komatovic, Lefteris Kokoris-Kogias, Alberto Sonnino, Igor Zablotchi · 2025 · DISC 2025, LIPIcs 356

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2025.28) · [DOI 10.4230/LIPIcs.DISC.2025.28](https://doi.org/10.4230/LIPIcs.DISC.2025.28) · Source checked 2026-12-15

## Result

The scheduler samples a pending directed link and delivers its oldest message. Each eligible link has a positive probability floor, independent of message contents. At n = 3f + 1 the binary algorithm has deterministic agreement and strong validity, with almost-sure termination under that scheduler.

## Where to check

Random scheduler on page 28:5, Algorithms 1 and 2, Theorems 18–20 and the absorbing-state argument in the proof of Theorem 20.

## Application to ConsensusFast

For a pacing rule, hold the values fixed and replay one favorable arrival order and one unfavorable fair order. Attribute any speedup to the observed ordering. Check separately how the protocol recovers when useful orders never occur.

## Limits of the comparison

The n = 3f + 1 construction uses signatures and reliable broadcast. ConsensusFast has no such scheduling distribution in its termination statement. Its proof must obtain progress from permitted randomness even under unfavorable fair scheduling.

## Questions using this paper

- [Does a pacing rule still recover if useful arrival orders disappear?](../leads/pace-counterfactual.md)
- [How much queue variation can a priority vote tolerate?](../leads/trailer-window.md)
- [Which events can a local checkpoint order?](../leads/callback-order.md)

## Concepts

[Progress estimation](../concepts/progress-estimation.md) · [Input pacing](../concepts/input-pacing.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Fallback and locks](../concepts/fallback.md) · [Timing margin](../concepts/timing-margin.md) · [Order of local events](../concepts/event-order.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
