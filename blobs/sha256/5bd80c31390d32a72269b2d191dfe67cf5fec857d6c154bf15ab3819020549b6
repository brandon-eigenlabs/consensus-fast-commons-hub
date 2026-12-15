---
id: "suredistrib"
title: "SureDistrib: Verifying Almost-Sure Termination of Composite Asynchronous Byzantine Protocols"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/common-coin.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: motivates, target: leads/callback-order.md }
---

# SureDistrib: Verifying Almost-Sure Termination of Composite Asynchronous Byzantine Protocols

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Longfei Qiu, Jingqi Xiao, Ji-Yong Shin, Zhong Shao · 2026 · Proceedings of the ACM on Programming Languages 10, PLDI, article 215

[Primary source](https://flint.cs.yale.edu/flint/publications/suredistrib.pdf) · [DOI 10.1145/3808293](https://doi.org/10.1145/3808293) · Source checked 2026-12-15

## Result

The authors give abstract probabilistic functionalities and rules for combining them in layers and in parallel. They use Rocq to verify almost-sure termination of a binary agreement protocol. Their running example shows why revealing a random choice too soon can invalidate a progress argument.

## Where to check

Sections 2.1 and 2.3, Sections 3.4–3.6 and Section 4.3. Section 4.4 reports the mechanization effort.

## Application to ConsensusFast

When moving a random step earlier, record what other participants have irrevocably sent when its result becomes visible. Compare those dependencies with the liveness lemmas for each layer of the Lean development.

## Limits of the comparison

The case study models the common coin as a primitive and proves its own progress property. The challenge has ideal ASKS and CRH, a segmented fairness assumption and an explicit finite-horizon quantifier order.

## Questions using this paper

- [Which events can a local checkpoint order?](../leads/callback-order.md)

## Concepts

[Lean certificate and replay](../concepts/verification.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Common randomness](../concepts/common-coin.md) · [Fallback and locks](../concepts/fallback.md) · [Order of local events](../concepts/event-order.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
