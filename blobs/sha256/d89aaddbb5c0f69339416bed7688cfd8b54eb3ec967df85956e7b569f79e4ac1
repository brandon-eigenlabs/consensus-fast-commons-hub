---
id: "paired-witness-broadcast"
title: "Optimistic Reliable Broadcast in Three Steps"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/totality-delay.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: motivates, target: leads/fast-rbc.md }
  - { rel: motivates, target: leads/switch-witness.md }
  - { rel: motivates, target: leads/delivery-gap.md }
  - { rel: motivates, target: leads/after-output.md }
---

# Optimistic Reliable Broadcast in Three Steps

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Nikita Polyanskii · 2026 · arXiv preprint 2610.05445

[Primary source](https://arxiv.org/abs/2610.05445) · [DOI 10.48550/arXiv.2610.05445](https://doi.org/10.48550/arXiv.2610.05445) · Source checked 2026-12-15

Earlier citation “confirm-ack” refers to this same paper. Use `paired-witness-broadcast` for the canonical record.

## Result

For seven participants with at most two Byzantine, the paper gives signature-free asynchronous broadcast with two steps under an honest broadcaster and at most one fault. Three steps suffice with an honest broadcaster and two faults. A second construction bounds the gap between honest deliveries by three steps. The deterministic lower bound at this optimistic budget is also three.

## Where to check

Preprint Table 1 and the note to Theorem 1.1 on p. 1. Theorems 1.1–1.2 and Corollary 1.3 on p. 2. The two annotations in edition 011 are combined here.

## Application to ConsensusFast

For seven parties, follow the two witnesses through the recipients’ histories. The optimistic fault budget is floor(7/2) − 2 = 1. Check separately when the last delivery happens and whether a peer missing a witness can finish.

## Limits of the comparison

The gap between deliveries starts with the first delivery. ConsensusFast measures from input availability and must agree even if one sender withholds a value. The paper is a preprint about broadcast.

## Questions using this paper

- [Does the broadcast optimism budget transfer?](../leads/fast-rbc.md)
- [When can a backup voter acknowledge a different proposal?](../leads/switch-witness.md)
- [Which participant actually sets the time of the last return?](../leads/delivery-gap.md)
- [Who supplies the missing bytes after a return?](../leads/after-output.md)

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Optimistic decisions](../concepts/fast-path.md) · [Lower bounds](../concepts/lower-bounds.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Totality delay](../concepts/totality-delay.md) · [Message delays](../concepts/communication-depth.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
