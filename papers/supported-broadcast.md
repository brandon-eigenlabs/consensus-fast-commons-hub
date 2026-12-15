---
id: "supported-broadcast"
title: "Asynchronous Byzantine Lattice Agreement with Logarithmic Response Time and Optimal Resilience"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: motivates, target: leads/pending-nomination.md }
---

# Asynchronous Byzantine Lattice Agreement with Logarithmic Response Time and Optimal Resilience

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Hagit Attiya, Yao David Kolegain, Arnaud Labourel, Alessia Milani · 2026 · arXiv preprint 2611.27663

[Primary source](https://arxiv.org/abs/2611.27663) · [DOI 10.48550/arXiv.2611.27663](https://doi.org/10.48550/arXiv.2611.27663) · Source checked 2026-12-15

## Result

A supported reliable broadcast carries a record of earlier messages needed to justify a later one. A recipient waits for enough local evidence to check that record. The authors use this mechanism for signature-free Byzantine lattice agreement with n > 3f and logarithmic response time in f.

## Where to check

Version 1, pages 5–6 on supported reliable broadcast, Algorithm 1, Lemmas 7–9 on admissibility and Theorem 18.

## Application to ConsensusFast

Give each row reference a precise list of prerequisite hints. Separate receipt, successful decoding and eligibility to count as evidence. Then establish which prerequisites will eventually reach other honest recipients when one recipient acts.

## Limits of the comparison

Lattice agreement permits comparable, unequal outputs. Two nested candidate sets can have different minima. The paper’s relay argument uses supported reliable broadcast, while a short direct advertisement may reach only one recipient.

## Questions using this paper

- [Would retaining an unresolved nomination save a full vote?](../leads/pending-nomination.md)

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Hint streams](../concepts/hint-streaming.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Lean certificate and replay](../concepts/verification.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
