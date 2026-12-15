---
id: "quorum-subsumption"
title: "Quorum Subsumption for Heterogeneous Quorum Systems"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: motivates, target: leads/shared-row-budget.md }
---

# Quorum Subsumption for Heterogeneous Quorum Systems

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Xiao Li, Eric Chan, Mohsen Lesani · 2023 · DISC 2023, LIPIcs 281, article 28

[Primary source](https://drops.dagstuhl.de/storage/00lipics/lipics-vol281-disc2023/LIPIcs.DISC.2023.28/LIPIcs.DISC.2023.28.pdf#page=5) · [DOI 10.4230/LIPIcs.DISC.2023.28](https://doi.org/10.4230/LIPIcs.DISC.2023.28) · Source checked 2026-12-15

## Result

For deterministic protocols satisfying the authors’ quorum axioms, intersection and weak availability alone can fail to support Byzantine reliable broadcast. Their positive construction uses strong availability. Each protected process has a fault-free quorum within which every member can find a quorum of its own.

## Where to check

Definitions 6–8, pp. 28:5–28:6. Section 3, Axioms 1–3, p. 28:7. Theorems 13–14 and Lemma 15, pp. 28:10–28:12.

## Application to ConsensusFast

If a recipient can accept a flexible row in a five-member roster, can each honest member supply the needed follow-up evidence using only that roster? Where this fails, identify the first message that must instead come from fallback.

## Limits of the comparison

The impossibility uses heterogeneous trust and explicit necessity, sufficiency and locality axioms. The seven participants share a committee and can leave an incomplete fast path. The result does not set a latency floor for that design.

## Questions using this paper

- [Which additional roster can a row safely name?](../leads/shared-row-budget.md)

## Concepts

[Quorum families](../concepts/quorum-families.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Possible fault sets](../concepts/fault-sets.md) · [Fallback and locks](../concepts/fallback.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Reusing a group report](../concepts/row-reuse.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
