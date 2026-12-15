---
id: "elastic-quorums"
title: "Fast Paxos meets Erasure-Codes and Elastic Quorums"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: motivates, target: leads/three-groups.md }
---

# Fast Paxos meets Erasure-Codes and Elastic Quorums

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Rithwik Kerur, Dahlia Malkhi, Amit Wieder · 2026 · arXiv preprint 2612.12481v1

[Primary source](https://arxiv.org/pdf/2612.12481v1#page=10) · [DOI 10.48550/arXiv.2612.12481](https://doi.org/10.48550/arXiv.2612.12481) · Source checked 2026-12-15

## Result

Fast-eAID varies the number of coded fragments carried on different paths. Its key intersection property lets the next leader reconstruct a committed value while ruling out enough fragments for a rival from the same round. The transition can reuse the encoding.

## Where to check

Version 1, Lemma 1 on PDF p. 10, Theorems 5–6 on pp. 13–14 and the fragment argument on p. 21.

## Application to ConsensusFast

Count distinct recoverable pieces of a candidate separately from the distinct senders confirming it. Check whether a sender contributing a prefix and its later suffix can accidentally be counted twice when a group changes.

## Limits of the comparison

The paper addresses crash faults and uses a stability condition for progress. Two Byzantine senders can equivocate about their fragments. The short prefixes in ConsensusFast are references within one sender’s history, with no distributed erasure code.

## Questions using this paper

- [Can one report help three groups and supply a third origin?](../leads/three-groups.md)

## Concepts

[Erasure coding](../concepts/erasure-coding.md) · [Optimistic decisions](../concepts/fast-path.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Information dispersal](../concepts/dispersal.md) · [Evidence of origin](../concepts/origin-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
