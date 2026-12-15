---
id: "adaptive-mvba"
title: "Optimal Adaptive Multi-Valued Byzantine Agreement"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: motivates, target: leads/first-offset.md }
---

# Optimal Adaptive Multi-Valued Byzantine Agreement

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Marc Dufay, Anton Paramonov, Roger Wattenhofer · 2026 · arXiv preprint 2608.17552

[Primary source](https://arxiv.org/abs/2608.17552) · [DOI 10.48550/arXiv.2608.17552](https://doi.org/10.48550/arXiv.2608.17552) · Source checked 2026-12-15

## Result

The asynchronous result obtains expected constant rounds and expected bit cost O(n log n · κ + tL + t²κ), for t < n/3, value length L and security parameter κ. The authors also give separate results that depend on the actual number of faults under stronger timing assumptions.

## Where to check

Theorems 1.1–1.4, specifically Theorem 1.3 for asynchrony.

## Application to ConsensusFast

Use the split between value traffic and authentication overhead to choose which bytes to measure. At small n a protocol saving value bytes can still delay the last receiver with control messages.

## Limits of the comparison

The asynchronous statement assumes PKI and a computationally bounded adversary. Its t² term uses the threshold t. Substituting the realized number of faulty processes from another theorem would change the claim.

## Questions using this paper

- [Can two advertisements stay in the same order under a larger shift?](../leads/first-offset.md)

## Concepts

[Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Message delays](../concepts/communication-depth.md) · [Wire encoding](../concepts/wire-encoding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
