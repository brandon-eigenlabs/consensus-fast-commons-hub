---
id: "bolt-dumbo"
title: "Bolt-Dumbo Transformer: Asynchronous Consensus As Fast As the Pipelined BFT"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: motivates, target: leads/retain-first.md }
---

# Bolt-Dumbo Transformer: Asynchronous Consensus As Fast As the Pipelined BFT

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Yuan Lu, Zhenliang Lu, Qiang Tang · 2022 · ACM CCS 2022, pp. 2159–2173

[Primary source](https://arxiv.org/pdf/2103.09425v4#page=16) · [DOI 10.1145/3548606.3559346](https://doi.org/10.1145/3548606.3559346) · Source checked 2026-12-15

## Result

The fast broadcast abstraction limits how far a valid log can advance after enough honest parties abandon it. When a valid block exists at the highest pending position R at the start of synchronization, the authors show that honest inputs to agreement lie in the two adjacent positions R and R − 1. Their fallback can then use agreement specialized to consecutive integers.

## Where to check

Authors’ version 4, Definition 5.1, PDF p. 7, Figure 13 on p. 10, Appendix C, Claims 1–3, pp. 16–17. The DOI identifies the conference paper.

## Application to ConsensusFast

Try assigning an ordered stage to a fast vote, a commitment and a return. Can one honest recovery observer still be two stages behind another after both collect five reports? A single such execution defeats a proposed reduction to two adjacent stages.

## Limits of the comparison

A certified position in an ordered log constrains its predecessors. Independent candidate values have no corresponding prefix order. The construction also assumes threshold cryptosystems with setup and a way to recover missing blocks.

## Questions using this paper

- [What must a switching voter remember about its first vote?](../leads/retain-first.md)

## Concepts

[Fallback and locks](../concepts/fallback.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Adopting a preference](../concepts/adoption.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Retaining evidence across stages](../concepts/retained-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
