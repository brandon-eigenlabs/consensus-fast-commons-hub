---
id: "lamport-bounds"
title: "Lower Bounds on Consensus"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: motivates, target: leads/skip-handler.md }
  - { rel: motivates, target: leads/launch-margin.md }
---

# Lower Bounds on Consensus

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Leslie Lamport · 2000 · Unpublished note, Compaq Systems Research Center, 13 March 2000

[Primary source](https://lamport.azurewebsites.net/pubs/consensus-bounds.pdf#page=4) · Source checked 2026-12-15

## Result

Under the note’s majority and progress conditions, all participants learning a decision takes at least two message delays. If every majority has at least three members, even one participant needs two. The argument compares what a sender knows with what a recipient could know in a partition.

## Where to check

March 2000 note, §§2–3, pp. 3–5, especially the distinction between one learner and all learners on p. 4.

## Application to ConsensusFast

Ask separately whether the first proposer can finish, whether any recipient can finish, and when the last required participant can finish. These quantities need different evidence.

## Limits of the comparison

The note concerns lost messages and majority sets with a complement property. Five-of-seven quorums lack that property. Its argument is a model comparison and gives no bound on the simulated nanoseconds.

## Questions using this paper

- [Can a pledge replace one reply without binding an honest voter twice?](../leads/skip-handler.md)
- [Which order changes actually move the last decision?](../leads/launch-margin.md)

## Concepts

[Causal paths](../concepts/causal-paths.md) · [Lower bounds](../concepts/lower-bounds.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Quorum intersection](../concepts/quorum-intersection.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
