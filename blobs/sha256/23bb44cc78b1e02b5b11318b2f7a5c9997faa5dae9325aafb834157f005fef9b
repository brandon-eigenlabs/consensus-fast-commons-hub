---
id: "hydrangea"
title: "Hydrangea: Optimistic Two-Round Partial Synchrony with Improved Fault Resilience"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: motivates, target: leads/last-sender.md }
---

# Hydrangea: Optimistic Two-Round Partial Synchrony with Improved Fault Resilience

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Nibesh Shrestha, Aniket Kate, Kartik Nayak · 2026 · 35th USENIX Security Symposium, pages 3677–3694

[Primary source](https://www.usenix.org/conference/usenixsecurity26/presentation/shrestha) · Source checked 2026-12-15

## Result

The protocol combines an optimistic two-round path and a three-round good case for a larger fault budget. With n = 3f + 2c + k + 1 its two-round guarantee covers up to floor((c + k)/2) actual faults. Within its stated range, the lower bound rules out guaranteeing two-round broadcast for a fault budget above floor((c + k + 2)/2).

## Where to check

USENIX proceedings PDF, Definitions 1–2 on PDF page 5, Theorem 3 on PDF page 6, and the protocol in Section 5 starting on PDF page 8.

## Application to ConsensusFast

At seven parties, f = 2 and c = k = 0, the construction guarantees the two-round case with no faults. The lower-bound proof illustrates why changing whether a sender participates in the first round matters when a second fault is silent.

## Limits of the comparison

The safety and progress model distinguishes Byzantine faults and additional crashes. The construction uses authenticated partial synchrony and state machine replication. Its impossibility statement concerns designated broadcast and does not impose the same output rule as ConsensusFast.

## Questions using this paper

- [Can a receiver finish without a third message from one active sender?](../leads/last-sender.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Lower bounds](../concepts/lower-bounds.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Message delays](../concepts/communication-depth.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
