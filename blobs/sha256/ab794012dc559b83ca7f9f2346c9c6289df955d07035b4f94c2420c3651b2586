---
id: "graded-dispersal"
title: "Simple Is COOL: Graded Dispersal and Its Applications for Byzantine Fault Tolerance"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: motivates, target: leads/pending-nomination.md }
  - { rel: motivates, target: leads/coordinate-binding.md }
  - { rel: motivates, target: leads/fragment-origin.md }
---

# Simple Is COOL: Graded Dispersal and Its Applications for Byzantine Fault Tolerance

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ittai Abraham, Gilad Asharov, Anirudh Chandramouli · 2025 · ITCS 2025, LIPIcs 325

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ITCS.2025.1) · [DOI 10.4230/LIPIcs.ITCS.2025.1](https://doi.org/10.4230/LIPIcs.ITCS.2025.1) · Source checked 2026-12-15

## Result

The asynchronous construction separates agreement among nonempty dispersal outputs from dissemination of the agreed data. Its dissemination protocol takes two rounds when at least f + 1 honest participants hold the same polynomial and every other honest participant starts empty. The composed reliable broadcast takes six rounds.

## Where to check

Section 4, Definition 4.1, Protocols 4.2, 4.5 and 4.8, and Theorems 4.3, 4.6 and 4.9.

## Application to ConsensusFast

For a short row reference, count the honest peers who could actually supply the referenced bytes. Prove that any recovery request can reach enough of them, including when the original sender stops responding.

## Limits of the comparison

The two-round cost starts with a specific distribution of matching data. A quorum of acknowledgments may include faulty senders or peers that only saw a prefix. Reliable broadcast also has a distinguished source.

## Questions using this paper

- [Would retaining an unresolved nomination save a full vote?](../leads/pending-nomination.md)
- [How many correct coordinates must two receivers share?](../leads/coordinate-binding.md)
- [How many matching labels force an honest sender to have voted for x?](../leads/fragment-origin.md)

## Concepts

[Information dispersal](../concepts/dispersal.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Hint streams](../concepts/hint-streaming.md) · [Wire encoding](../concepts/wire-encoding.md) · [Erasure coding](../concepts/erasure-coding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
