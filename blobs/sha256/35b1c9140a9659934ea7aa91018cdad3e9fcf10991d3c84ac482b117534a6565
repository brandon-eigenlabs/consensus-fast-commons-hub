---
id: "refined-quorums"
title: "Refined Quorum Systems"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: motivates, target: leads/two-histories.md }
  - { rel: motivates, target: leads/symbolic-vote.md }
---

# Refined Quorum Systems

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Rachid Guerraoui, Marko Vukolić · 2010 · Distributed Computing 23(1), 1–42

[Primary source](https://vukolic.com/RQS-DC.pdf#page=33) · [DOI 10.1007/s00446-010-0103-7](https://doi.org/10.1007/s00446-010-0103-7) · Source checked 2026-12-15

## Result

Theorem 5 gives a necessary condition for the authors’ fastest consensus guarantee. The intersection of any two class 1 quorums with any class 3 quorum must contain an acceptor outside the union of any two admissible sets of faulty acceptors.

## Where to check

Author manuscript, Property 2 (P2) and Section 4.3, Theorem 5, printed p. 32 (PDF p. 33). The journal version has different pagination.

## Application to ConsensusFast

If a primary can resolve a short vote locally and a follower must wait for its value, which intersections between the two decision rules and the slow recovery rule preserve evidence of a unique result?

## Limits of the comparison

This bound assumes at least two proposers and three learners, with termination under eventual synchrony given an all-correct class 3 quorum. ConsensusFast receivers can learn different facts from the same sender set, so an application must first justify the mapping from messages to quorum members.

## Questions using this paper

- [Can two possible fault sets cover the common witnesses?](../leads/two-histories.md)
- [What makes an omitted vote recoverable?](../leads/symbolic-vote.md)

## Concepts

[Quorum families](../concepts/quorum-families.md) · [Optimistic decisions](../concepts/fast-path.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Lower bounds](../concepts/lower-bounds.md) · [Possible fault sets](../concepts/fault-sets.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
