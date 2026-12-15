---
id: "reducer"
title: "Hash-Based Asynchronous MVBA with Optimal Complexity and Near-Optimal Resilience"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/common-coin.md }
  - { rel: related, target: concepts/rank-ordering.md }
  - { rel: motivates, target: leads/collision.md }
---

# Hash-Based Asynchronous MVBA with Optimal Complexity and Near-Optimal Resilience

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Jovan Komatovic, Joachim Neu, Tim Roughgarden · 2026 · IEEE ICDCS 2026

[Primary source](https://arxiv.org/abs/2410.12755) · [DOI 10.1109/2575-8411.2026.00017](https://doi.org/10.1109/2575-8411.2026.00017) · Source checked 2026-12-15

## Result

Reducer and Reducer++ narrow the set of candidate values before reconstruction. Reducer tolerates fewer than n/4 adaptive faults. Reducer++ approaches n/3 with a fixed fractional gap and uses random-oracle hashing for progress.

## Where to check

Linked extended version under the title Toward Optimal-Complexity Hash-Based Asynchronous MVBA with Optimal Resilience, Table 1 and the protocol overview.

## Application to ConsensusFast

Separate an identifier’s role in binding data from the randomness used to choose among candidates. For a compact row, prove that a correct participant can recover any value needed after selection.

## Limits of the comparison

The comparison excludes the cost of common coins. The ideal CRH interface lets the adversary choose fresh digests, so it cannot generate the unbiased choices used by Reducer++.

## Questions using this paper

- [What does a two-byte rank erase?](../leads/collision.md)

## Concepts

[External validity](../concepts/external-validity.md) · [Information dispersal](../concepts/dispersal.md) · [Common randomness](../concepts/common-coin.md) · [Proposal ranking](../concepts/rank-ordering.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
