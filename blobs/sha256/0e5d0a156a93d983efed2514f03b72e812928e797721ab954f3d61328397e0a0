---
id: "oblivious-adversaries"
title: "The Time Complexity of Consensus Under Oblivious Message Adversaries"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/hidden-paths.md }
  - { rel: related, target: concepts/message-adversary.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: motivates, target: leads/missing-chain.md }
---

# The Time Complexity of Consensus Under Oblivious Message Adversaries

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Kyrill Winkler, Ami Paz, Hugo Rincon Galeana, Stefan Schmid, Ulrich Schmid · 2023 · ITCS 2023, LIPIcs 251, article 100

[Primary source](https://drops.dagstuhl.de/storage/00lipics/lipics-vol251-itcs2023/LIPIcs.ITCS.2023.100/LIPIcs.ITCS.2023.100.pdf#page=15) · [DOI 10.4230/LIPIcs.ITCS.2023.100](https://doi.org/10.4230/LIPIcs.ITCS.2023.100) · Source checked 2026-12-15

## Result

An adversary selects a directed communication graph from a fixed set each round. If the authors’ refinement after i iterations leaves a component whose root sets have empty common intersection, some process in some run must still be undecided after i rounds.

## Where to check

Root compatibility on p. 100:5, Algorithm 1 on p. 100:8 and Theorem 14 on p. 100:15. Theorem 18 on p. 100:19 concerns the decision procedure.

## Application to ConsensusFast

When two fast histories have no direct conflict, look for intermediate histories. Keep track of which learner sees an identical prefix on each edge and whether one candidate remains possible throughout the connected component.

## Limits of the comparison

A round graph specifies which deliveries occur in that round. An arbitrary fair asynchronous execution lacks those rounds, and the challenge permits inconsistent messages from faulty participants.

## Questions using this paper

- [Can the missing reply hide a chain of earlier endorsements?](../leads/missing-chain.md)

## Concepts

[Hidden paths](../concepts/hidden-paths.md) · [Message adversaries](../concepts/message-adversary.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Lower bounds](../concepts/lower-bounds.md) · [Message delays](../concepts/communication-depth.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
