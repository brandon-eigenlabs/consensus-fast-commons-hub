---
id: "approximate-coin"
title: "Distributed Randomness from Approximate Agreement"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/common-coin.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: motivates, target: leads/delay-reveal.md }
---

# Distributed Randomness from Approximate Agreement

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Luciano Freitas, Petr Kuznetsov, Andrei Tonkikh · 2022 · DISC 2022, LIPIcs 246

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2022.24) · [DOI 10.4230/LIPIcs.DISC.2022.24](https://doi.org/10.4230/LIPIcs.DISC.2022.24) · Source checked 2026-12-15

## Result

The authors separate two relaxations of common randomness. One bounds how far outputs can differ. The other permits a small probability that participants fail to obtain the same number.

## Where to check

Introduction and Sections 3.2–3.5 and 4 of the DISC paper.

## Application to ConsensusFast

For a replacement ranking step, identify the exact event needed for progress. A positive chance of a common winner can be useful even when some trials produce different local choices.

## Limits of the comparison

ConsensusFast requires agreement for every reachable execution. A failed random trial must leave all choices safe and preserve a route to another trial.

## Questions using this paper

- [What work can precede reconstruction?](../leads/delay-reveal.md)

## Concepts

[Common randomness](../concepts/common-coin.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
