---
id: "revisiting-binary-consensus"
title: "Brief Announcement: Revisiting Signature-Free Asynchronous Byzantine Consensus"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/common-coin.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: motivates, target: leads/quiet-check.md }
---

# Brief Announcement: Revisiting Signature-Free Asynchronous Byzantine Consensus

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Christian Cachin, Luca Zanolini · 2021 · DISC 2021, LIPIcs 209

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2021.51) · [DOI 10.4230/LIPIcs.DISC.2021.51](https://doi.org/10.4230/LIPIcs.DISC.2021.51) · Source checked 2026-12-15

## Result

An adversary can delay messages until learning the coin and thereby prevent progress in the original 2014 binary protocol. The repair orders messages on each link and lets the local candidate set evolve while the coin runs.

## Where to check

Page 51:3, discussion immediately before Algorithm 2.

## Application to ConsensusFast

At a proposed early reveal, list all messages the scheduler can still delay. Check that their later arrival cannot remove every candidate responsible for the claimed probability of progress.

## Limits of the comparison

The repair relies on FIFO ordering that includes the coin traffic. Its argument addresses the earlier 2014 protocol, whose 2015 journal successor had already addressed the issue.

## Questions using this paper

- [Can a local event release an already eligible row?](../leads/quiet-check.md)

## Concepts

[Common randomness](../concepts/common-coin.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Lean certificate and replay](../concepts/verification.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
