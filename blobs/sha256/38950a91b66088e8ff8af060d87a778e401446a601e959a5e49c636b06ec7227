---
id: "canetti-rabin"
title: "Fast Asynchronous Byzantine Agreement with Optimal Resilience"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/secret-sharing.md }
  - { rel: related, target: concepts/common-coin.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: motivates, target: leads/delay-reveal.md }
---

# Fast Asynchronous Byzantine Agreement with Optimal Resilience

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ran Canetti, Tal Rabin · 1993 · ACM STOC 1993

[Primary source](https://cris.tau.ac.il/en/publications/fast-asynchronous-byzantine-agreement-with-optimal-resilience/) · [DOI 10.1145/167088.167105](https://doi.org/10.1145/167088.167105) · Source checked 2026-12-15

## Result

An asynchronous verifiable secret sharing scheme supports agreement with fewer than one third faulty players. Completion has overwhelming probability, with constant expected time conditional on completion.

## Where to check

Abstract, pages 42–51 of the proceedings.

## Application to ConsensusFast

Use the distinction between committing to a secret and reconstructing it to review when a fast path can safely trigger fallback randomness.

## Limits of the comparison

The construction assumes private links between players. ConsensusFast exposes authenticated messages publicly and supplies secrecy only through its specified ideal functionality.

## Questions using this paper

- [What work can precede reconstruction?](../leads/delay-reveal.md)

## Concepts

[Asynchronous secret sharing](../concepts/secret-sharing.md) · [Common randomness](../concepts/common-coin.md) · [Fallback and locks](../concepts/fallback.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
