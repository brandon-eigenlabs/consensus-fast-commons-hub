---
id: "locher-broadcast"
title: "Byzantine Reliable Broadcast with Low Communication and Time Complexity"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: motivates, target: leads/one-extra-event.md }
---

# Byzantine Reliable Broadcast with Low Communication and Time Complexity

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Thomas Locher · 2025 · OPODIS 2024, LIPIcs 324

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2024.16) · [DOI 10.4230/LIPIcs.OPODIS.2024.16](https://doi.org/10.4230/LIPIcs.OPODIS.2024.16) · Source checked 2026-12-15

## Result

The first protocol delivers in three rounds with an honest sender using hash commitments and coded fragments. A second construction adds signature shares to obtain two rounds when the sender behaves honestly.

## Where to check

Page 16:3 and Sections 3–4 of the proceedings paper.

## Application to ConsensusFast

Compare forwarding a fragment with sending a reference and retaining enough evidence to check the reconstructed message. Count all witness bytes and extra receive events.

## Limits of the comparison

Only the hash-based construction is a starting point under the supplied cryptographic interfaces. The paper’s large-message overhead ratios exclude costs that can dominate a 64-byte input.

## Questions using this paper

- [How much can a delayed close save?](../leads/one-extra-event.md)

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Information dispersal](../concepts/dispersal.md) · [Wire encoding](../concepts/wire-encoding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
