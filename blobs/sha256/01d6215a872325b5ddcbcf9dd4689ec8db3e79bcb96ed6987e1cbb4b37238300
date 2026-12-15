---
id: "shoup-smart-avss"
title: "Lightweight Asynchronous Verifiable Secret Sharing with Optimal Resilience"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/secret-sharing.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
---

# Lightweight Asynchronous Verifiable Secret Sharing with Optimal Resilience

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Victor Shoup, Nigel P. Smart · 2024 · Journal of Cryptology 37, article 27

[Primary source](https://link.springer.com/article/10.1007/s00145-024-09505-6) · [DOI 10.1007/s00145-024-09505-6](https://doi.org/10.1007/s00145-024-09505-6) · Source checked 2026-12-15

## Result

Once one honest party obtains a share, the protocol ensures that the other honest parties eventually obtain theirs. A dealer can batch secrets to reduce amortized communication when the parties cooperate.

## Where to check

Abstract and Section 1, opening discussion of completeness and channels.

## Application to ConsensusFast

Check how delivery of one share creates an obligation to the remaining participants. Keep that condition separate from the threshold authorizing reconstruction.

## Limits of the comparison

The underlying channels provide privacy. ConsensusFast’s network is public, and its ASKS interface reveals evaluations under specified conditions. A batch cost cannot be assumed for one ideal call.

## Concepts

[Asynchronous secret sharing](../concepts/secret-sharing.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
