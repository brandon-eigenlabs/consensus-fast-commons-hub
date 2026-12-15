---
id: "threshold-decomposition"
title: "Verification of Threshold-Based Distributed Algorithms by Decomposition to Decidable Logics"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: motivates, target: leads/known-outside.md }
  - { rel: motivates, target: leads/guarded-reuse.md }
---

# Verification of Threshold-Based Distributed Algorithms by Decomposition to Decidable Logics

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Idan Berkovits, Marijana Lazić, Giuliano Losa, Oded Padon, Sharon Shoham · 2019 · arXiv preprint 1905.07805v1

[Primary source](https://arxiv.org/pdf/1905.07805v1#page=12) · [DOI 10.48550/arXiv.1905.07805](https://doi.org/10.48550/arXiv.1905.07805) · Source checked 2026-12-15

## Result

The authors give threshold sets first-order representations and infer valid intersection properties separately using set and arithmetic reasoning. This lets a protocol proof appeal to the resulting membership facts. Their experiments include the one-step decision path in Bosco.

## Where to check

Extended version, Figure 1 on PDF p. 6, Theorem 1 on p. 10, Algorithm 1 on p. 12, Theorem 2 on p. 13 and Figure 2 on p. 20.

## Application to ConsensusFast

Ask for a second common honest identity after excluding one name. Then condition the query on an omitted primary that is already known to be faulty. Which assumptions let the proof exclude one more name?

## Limits of the comparison

A threshold argument can account for the number of real supporters. It needs an additional predicate to tell whether a shared sender supplied a fixed value or a reusable report. Finiteness of the inference procedure also comes with hypotheses on the thresholds.

## Questions using this paper

- [What if the deferred voter heard another primary advertisement?](../leads/known-outside.md)
- [Can a vote rule out a second shared report?](../leads/guarded-reuse.md)

## Concepts

[Lean certificate and replay](../concepts/verification.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Possible fault sets](../concepts/fault-sets.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Excluding a known fault](../concepts/excluded-fault.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
