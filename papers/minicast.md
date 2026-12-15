---
id: "minicast"
title: "MiniCast: Minimizing the Communication Complexity of Reliable Broadcast"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: motivates, target: leads/after-output.md }
---

# MiniCast: Minimizing the Communication Complexity of Reliable Broadcast

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Thomas Locher, Victor Shoup · 2025 · EUROCRYPT 2025, 96–115

[Primary source](https://opencryptology.org/2024/571.pdf#page=8) · [DOI 10.1007/978-3-031-91092-0_4](https://doi.org/10.1007/978-3-031-91092-0_4) · Source checked 2026-12-15

## Result

With authenticated point-to-point links, collision-resistant hashes and t < n/3, the four-round base protocol supports asynchronous reliable broadcast. Optimizations reduce communication for an ℓ-bit message to 1.5ℓn + O(κn² log n) bits with κ-bit digests.

## Where to check

Full paper, Figure 1, Theorem 4.1 and Sections 4.1–4.1.1, equations (3)–(4), pp. 8–11.

## Application to ConsensusFast

A confirmer that reconstructs the message can send certified pieces to lagging voters. For any proposed removal of a retransmission, trace which honest participants still supply the missing data.

## Limits of the comparison

The bound uses recipient-specific omissions. Regular challenge messages are broadcast, and one sender’s delivery guarantee does not cover the choice of a validated consensus value. The security statement is computational.

## Questions using this paper

- [Who supplies the missing bytes after a return?](../leads/after-output.md)

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Information dispersal](../concepts/dispersal.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Wire encoding](../concepts/wire-encoding.md) · [Binding a vote](../concepts/binding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
