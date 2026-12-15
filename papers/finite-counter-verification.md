---
id: "finite-counter-verification"
title: "Parameterized Verification of Asynchronous Round-Based Distributed Algorithms via Reduction to Finite-Counter Systems"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: motivates, target: leads/sender-mask.md }
---

# Parameterized Verification of Asynchronous Round-Based Distributed Algorithms via Reduction to Finite-Counter Systems

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Nathalie Bertrand, Pranav Ghorpade, Sasha Rubin · 2026 · CONCUR 2026, LIPIcs 391

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.CONCUR.2026.20) · [DOI 10.4230/LIPIcs.CONCUR.2026.20](https://doi.org/10.4230/LIPIcs.CONCUR.2026.20) · Source checked 2026-12-15

## Result

For the paper’s process templates and history-count specifications, the authors give a sound and complete reduction to temporal model checking with finitely many counters. A guard restriction keeps successive abstract receive choices consistent with a realizable delivery history.

## Where to check

Section 3.1, discussion before Proposition 4, Proposition 5 and Theorem 10. Section 3.2, Theorem 14. Section 4 describes the case studies.

## Application to ConsensusFast

Compare two states with identical vote and row counts but different sender overlap. Before merging the states, check that each next delivery preserves the same certificate choices. Keep sender roles and earlier messages in the model wherever this test fails.

## Limits of the comparison

Finitely many counters can still be unbounded. The case studies model random choices nondeterministically. A counting model needs a separate refinement argument for identity-sensitive code and cannot establish the required probability bound on its own.

## Questions using this paper

- [Can an incremental sender mask preserve every certificate choice?](../leads/sender-mask.md)

## Concepts

[Lean certificate and replay](../concepts/verification.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Progress estimation](../concepts/progress-estimation.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
