---
id: "black-marlin"
title: "DAG It Off: Latency Prefers No Common Coins"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/common-coin.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/totality-delay.md }
  - { rel: motivates, target: leads/delivery-gap.md }
---

# DAG It Off: Latency Prefers No Common Coins

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ignacio Amores-Sesar, Viktor Grøndal, Adam Holmgård, Mads Ottendal · 2025 · LIPIcs 356, DISC 2025, article 5

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2025.5) · [DOI 10.4230/LIPIcs.DISC.2025.5](https://doi.org/10.4230/LIPIcs.DISC.2025.5) · Source checked 2026-12-15

## Result

Black Marlin organizes partially synchronous Byzantine atomic broadcast around a directed acyclic graph. The authors avoid separate reliable broadcast and common coin primitives and report three communication rounds in their favorable setting.

## Where to check

Publisher record and abstract in the corresponding DataCite record. We have not reanalyzed the empirical protocol comparison.

## Application to ConsensusFast

Inspect which received messages do two jobs. Could an advertisement also serve as an authenticated report, and which receipts would a recovering participant still need to see?

## Limits of the comparison

Atomic broadcast can amortize information across decisions and this result assumes partial synchrony. The three rounds do not give the time from first to last honest return in one asynchronous instance.

## Questions using this paper

- [Which participant actually sets the time of the last return?](../leads/delivery-gap.md)

## Concepts

[Common randomness](../concepts/common-coin.md) · [Network assumptions](../concepts/network-assumptions.md) · [Message delays](../concepts/communication-depth.md) · [Totality delay](../concepts/totality-delay.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
