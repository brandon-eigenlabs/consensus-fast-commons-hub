---
id: "scalable-brb"
title: "Scalable Byzantine Reliable Broadcast"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/quorum-load.md }
  - { rel: motivates, target: leads/sampling-guard.md }
---

# Scalable Byzantine Reliable Broadcast

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Rachid Guerraoui, Petr Kuznetsov, Matteo Monti, Matej Pavlovic, Dragos-Adrian Seredinschi · 2019 · LIPIcs 146, DISC 2019, article 22

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2019.22) · [DOI 10.4230/LIPIcs.DISC.2019.22](https://doi.org/10.4230/LIPIcs.DISC.2019.22) · Source checked 2026-12-15

## Result

The probabilistic service allows a small failure probability for each broadcast property. Samples take the place of full quorums, reducing per-participant costs to logarithmic order in the system size under the stated conditions.

## Where to check

Conference publisher abstract, paragraphs 2–4, and publisher author list. The complexity statement is abstract-level.

## Application to ConsensusFast

Try sampling to rank which reports to send first. Give the receiver an exact authorization test on the messages actually collected and a fair way to obtain the remaining reports.

## Limits of the comparison

The conference article and the extended version have different bylines. We cite the five-author conference record. Transplanting the full relaxed broadcast abstraction would change the safety guarantee.

## Questions using this paper

- [Can a sample guide timing without weakening the agreement test?](../leads/sampling-guard.md)

## Concepts

[Sampling risk](../concepts/sampling-risk.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Quorum load](../concepts/quorum-load.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
