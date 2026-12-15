---
id: "thelma"
title: "Revisiting Fast Practical Byzantine Fault Tolerance: Thelma, Velma, and Zelma"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: motivates, target: leads/provisional-recovery.md }
  - { rel: motivates, target: leads/triple-view.md }
---

# Revisiting Fast Practical Byzantine Fault Tolerance: Thelma, Velma, and Zelma

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ittai Abraham, Guy Gueta, Dahlia Malkhi, Jean-Philippe Martin · 2018 · arXiv preprint 1801.10022

[Primary source](https://arxiv.org/abs/1801.10022) · [DOI 10.48550/arXiv.1801.10022](https://doi.org/10.48550/arXiv.1801.10022) · Source checked 2026-12-15

## Result

Thelma separates the highest view that can support a fast decision from the highest view with a recovery certificate. A tie can be resolved using what a recovery certificate rules out. Velma also takes log prefixes into account.

## Where to check

Sections 2.2–2.4 compare the two forms of evidence. Sections 3.2–3.4 handle logs. The introduction describes proof scope.

## Application to ConsensusFast

For a locally reconstructed acknowledgement, identify the earlier message and the exact value it certifies. Give separate arguments for the case of a complete fast decision and the case in which only a recovery decision is possible.

## Limits of the comparison

These proposals use signed, numbered views. The authors present proof sketches. A local channel observation in the challenge cannot serve as a signed report to a later leader.

## Questions using this paper

- [Can a revocable preference speed up a binding vote?](../leads/provisional-recovery.md)
- [Does recovery actually need the same honest witness?](../leads/triple-view.md)

## Concepts

[Evidence carried into recovery](../concepts/recovery-evidence.md) · [Fallback and locks](../concepts/fallback.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Optimistic decisions](../concepts/fast-path.md) · [Quorum families](../concepts/quorum-families.md) · [Speculative replies](../concepts/speculative-replies.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
