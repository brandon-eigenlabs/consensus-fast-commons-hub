---
id: "quorum-trees"
title: "Quorum Tree Abstractions of Consensus Protocols"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: motivates, target: leads/local-commit.md }
---

# Quorum Tree Abstractions of Consensus Protocols

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Berk Cirisci, Constantin Enea, Suha Orhun Mutluergil · 2023 · arXiv preprint 2301.09946v1

[Primary source](https://arxiv.org/pdf/2301.09946v1#page=10) · [DOI 10.48550/arXiv.2301.09946](https://doi.org/10.48550/arXiv.2301.09946) · Source checked 2026-12-15

## Result

A quorum tree abstracts away message delivery order while recording successful additions and commitments. The authors characterize legal sequences of these operations and use the characterization to check refinements from several protocols, including HotStuff and PBFT.

## Where to check

Extended paper, Proposition 3 on PDF p. 8, Theorem 1 on p. 10, refinement discussion on pp. 14–15 and Theorems 3–4 on pp. 19–20.

## Application to ConsensusFast

Map the first irreversible commitment and each subsequent return to explicit events. Check whether two runs with the same abstract events may differ in which value a short acknowledgment can confirm.

## Limits of the comparison

An overlapping collection of candidate groups has no obvious round-parent relation. A mapping to the tree needs a proof that discarded events cannot change the value attached to an abstract commitment.

## Questions using this paper

- [What can a local commitment establish when the last five acknowledgments arrive?](../leads/local-commit.md)

## Concepts

[Lean certificate and replay](../concepts/verification.md) · [Order of local events](../concepts/event-order.md) · [Binding a vote](../concepts/binding.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Protocol refinement](../concepts/protocol-refinement.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
