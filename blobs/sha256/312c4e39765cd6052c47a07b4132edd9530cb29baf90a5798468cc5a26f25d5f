---
id: "heterogeneous-paxos"
title: "Heterogeneous Paxos: Technical Report"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: motivates, target: leads/known-outside.md }
  - { rel: motivates, target: leads/three-groups.md }
---

# Heterogeneous Paxos: Technical Report

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Isaac Sheff, Xinwen Wang, Robbert van Renesse, Andrew C. Myers · 2020 · arXiv preprint 2011.08253v2

[Primary source](https://arxiv.org/pdf/2011.08253v2#page=5) · [DOI 10.48550/arXiv.2011.08253](https://doi.org/10.48550/arXiv.2011.08253) · Source checked 2026-12-15

## Result

Learners specify when they require agreement with other learners and which acceptor sets suffice for progress. The learner graph separates pairwise safety assumptions from the quorums that an individual learner can wait for.

## Where to check

Technical report v2, Definitions 1–4 on PDF pp. 4–5, learner graph discussion on pp. 5–7, Definitions 11–13 on pp. 8–9 and the message signer on p. 12.

## Application to ConsensusFast

Create a table for pairs of decision rules. For each pair record the identities that must be honest for the two observations to agree. Check all permitted faults even when a given pair never appears in a performance trace.

## Limits of the comparison

A heterogeneous protocol may require agreement only for learners connected under the actual fault assumptions. ConsensusFast requires agreement for every pair of honest returns. Signed message references are also a stronger communication mechanism.

## Questions using this paper

- [What if the deferred voter heard another primary advertisement?](../leads/known-outside.md)
- [Can one report help three groups and supply a third origin?](../leads/three-groups.md)

## Concepts

[Quorum families](../concepts/quorum-families.md) · [Possible fault sets](../concepts/fault-sets.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Network assumptions](../concepts/network-assumptions.md) · [Excluding a known fault](../concepts/excluded-fault.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
