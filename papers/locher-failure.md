---
id: "locher-failure"
title: "Efficient Byzantine Reliable Broadcast in the Failure Case"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: motivates, target: leads/one-extra-event.md }
  - { rel: motivates, target: leads/coded-cost.md }
  - { rel: motivates, target: leads/queue-depth.md }
---

# Efficient Byzantine Reliable Broadcast in the Failure Case

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Thomas Locher · 2026 · OPODIS 2025, LIPIcs 361

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2025.12) · [DOI 10.4230/LIPIcs.OPODIS.2025.12](https://doi.org/10.4230/LIPIcs.OPODIS.2025.12) · Source checked 2026-12-15

## Result

Lightweight readiness tests can gate expensive broadcast traffic when a faulty sender might otherwise consume substantial bandwidth without enabling any delivery. Six properties connect the test to the broadcast algorithm.

## Where to check

Properties 1–6 and Theorem 2, especially page 12:5.

## Application to ConsensusFast

Measure how much of a speculative hint stream is unused on a slow execution. Try delaying a large batch until there is evidence of demand, then prove that a necessary transfer eventually starts.

## Limits of the comparison

These detectors have explicit correctness conditions. A timing estimate alone cannot stand in for readiness, and designs that use digital signatures require a different implementation here.

## Questions using this paper

- [How much can a delayed close save?](../leads/one-extra-event.md)
- [When does a coded broadcast reduce the last receiver’s delay?](../leads/coded-cost.md)
- [Which earlier receipt changes the slowest receiver?](../leads/queue-depth.md)

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Hint streams](../concepts/hint-streaming.md) · [Progress estimation](../concepts/progress-estimation.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
