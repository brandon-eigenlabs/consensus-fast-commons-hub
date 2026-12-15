---
id: "ocior"
title: "OciorMVBA: Near-Optimal Error-Free Asynchronous MVBA"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/common-coin.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: motivates, target: leads/priority-coverage.md }
---

# OciorMVBA: Near-Optimal Error-Free Asynchronous MVBA

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Jinyuan Chen · 2024 · arXiv preprint 2501.00214

[Primary source](https://arxiv.org/abs/2501.00214) · [DOI 10.48550/arXiv.2501.00214](https://doi.org/10.48550/arXiv.2501.00214) · Source checked 2026-12-15

## Result

The main protocol recursively partitions the network. A parent set with fewer than one third faulty members has a child with the same property. A value agreed in that subtree can be checked and disseminated while the parent resolves the choice between children.

## Where to check

Version 1, submitted December 31, 2024. Algorithm 1, Lemmas 1–2 and Theorems 1–3 in Section II. Sections III and IV treat the variants.

## Application to ConsensusFast

Test whether a pair of independently prepared candidate sets can share the cost of checking and sending values. Keep a proof of which subset can make progress and which evidence lets an outside receiver validate its choice.

## Limits of the comparison

The construction assumes a common coin. The relaxed-resilience and hash variants have separate guarantees. For a seven-node experiment, a recursive layer can cost more message delays than it saves.

## Questions using this paper

- [When does a third sender help?](../leads/priority-coverage.md)

## Concepts

[External validity](../concepts/external-validity.md) · [Common randomness](../concepts/common-coin.md) · [Information dispersal](../concepts/dispersal.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
