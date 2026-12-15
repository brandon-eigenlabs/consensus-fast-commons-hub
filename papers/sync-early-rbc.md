---
id: "sync-early-rbc"
title: "Good-case Early-Stopping Latency of Synchronous Byzantine Reliable Broadcast: The Deterministic Case (Extended Version)"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/early-stopping.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: motivates, target: leads/relay-target.md }
---

# Good-case Early-Stopping Latency of Synchronous Byzantine Reliable Broadcast: The Deterministic Case (Extended Version)

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Timothé Albouy, Davide Frey, Michel Raynal, François Taïani · 2023 · arXiv preprint 2303.05152v2

[Primary source](https://arxiv.org/abs/2303.05152) · [DOI 10.48550/arXiv.2303.05152](https://doi.org/10.48550/arXiv.2303.05152) · Source checked 2026-12-15

## Result

For an honest broadcaster the authors obtain a round bound of max(2, t + 3 − c) for deterministic synchronous reliable broadcast. Here c counts actual correct participants and t bounds Byzantine faults.

## Where to check

Abstract and Section 1 for the good-case definition, with the weighted predicate developed later in the paper.

## Application to ConsensusFast

Compare which positive reports justify a local delivery when the sender is honest. Then repeat with two receivers seeing different first messages.

## Limits of the comparison

The correct participants cannot in general infer c by counting arrivals. The round guarantees and the authentication model require fresh justification before reusing a predicate in asynchronous agreement.

## Questions using this paper

- [Which receiver can use a relay that is one report short?](../leads/relay-target.md)

## Concepts

[Early deciding and early stopping](../concepts/early-stopping.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Decision preconditions](../concepts/decision-conditions.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
