---
id: "minicast-rounds"
title: "Towards Reliable Broadcast with Optimal Communication and Round Complexity"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: motivates, target: leads/after-output.md }
---

# Towards Reliable Broadcast with Optimal Communication and Round Complexity

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Thomas Locher, Victor Shoup · 2026 · ACM SPAA 2026, 155–166

[Primary source](https://opencryptology.org/2025/779/versions/20260428T172000Z.pdf#page=9) · [DOI 10.1145/3816782.3819206](https://doi.org/10.1145/3816782.3819206) · Source checked 2026-12-15

## Result

The hash-based MiniCast∗ protocol uses three rounds with an honest broadcaster under t < n/3. It sends at most 1.5ℓn + 9ℓ + O(κn² log n) bits. Two further protocols obtain two rounds using threshold signatures.

## Where to check

Revised full paper, Sections 2.4–3, Figure 1 and Theorem 3.1. See Theorems 4.1 and 5.1 for the signature assumptions.

## Application to ConsensusFast

With seven parties and two faults, the vote guard requires five echoes or three votes for a common tag, plus three certified pieces that recover the voter's own fragment. Trace those two requirements separately after the faulty senders go silent.

## Limits of the comparison

The protocol relies on authenticated point-to-point communication and computational assumptions. Its per-recipient pieces, signatures for the shorter variants and long-message savings need separate justification in the challenge.

## Questions using this paper

- [Who supplies the missing bytes after a return?](../leads/after-output.md)

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Information dispersal](../concepts/dispersal.md) · [Message delays](../concepts/communication-depth.md) · [Quorum intersection](../concepts/quorum-intersection.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
