---
id: "federated-quorums"
title: "Federated Byzantine Quorum Systems"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: motivates, target: leads/shared-row-budget.md }
---

# Federated Byzantine Quorum Systems

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Álvaro García-Pérez, Alexey Gotsman · 2019 · OPODIS 2018, LIPIcs 125, article 17, published 2019

[Primary source](https://software.imdea.org/~gotsman/papers/stellar-opodis18.pdf#page=13) · [DOI 10.4230/LIPIcs.OPODIS.2018.17](https://doi.org/10.4230/LIPIcs.OPODIS.2018.17) · Source checked 2026-12-15

## Result

The model allows correct servers to disagree about the quorum slices claimed by faulty servers. If every correct view has quorum intersection and at least one server is intact, quorums drawn from different correct views share an intact server. This supports consistency of the READY messages sent by intact servers.

## Where to check

Section 5, Example 19, Propositions 20–21, Theorem 22 and Lemma 23, pp. 17:12–17:13.

## Application to ConsensusFast

Let two recipients see different original labels from a faulty participant. For each honest row in both supports, which interpretations can coexist under a single immutable label, and which other sender binds the value?

## Limits of the comparison

The paper derives weakly reliable broadcast from decentralized trust assumptions. An intact server has a specific definition in that model. A shared honest row in a fixed committee can identify a roster without identifying a value.

## Questions using this paper

- [Which additional roster can a row safely name?](../leads/shared-row-budget.md)

## Concepts

[Quorum families](../concepts/quorum-families.md) · [Equivocation](../concepts/equivocation.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Reusing a group report](../concepts/row-reuse.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
