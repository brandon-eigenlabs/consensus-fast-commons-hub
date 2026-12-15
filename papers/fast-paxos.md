---
id: "fast-paxos"
title: "Fast Paxos"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: related, target: concepts/recovery-threshold.md }
  - { rel: motivates, target: leads/exact-ack-group.md }
  - { rel: motivates, target: leads/guarded-reuse.md }
---

# Fast Paxos

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Leslie Lamport · 2006 · Distributed Computing 19(2)

[Primary source](https://web.eecs.umich.edu/~manosk/assets/papers/fast_paxos.pdf#page=9) · [DOI 10.1007/s00446-006-0005-x](https://doi.org/10.1007/s00446-006-0005-x) · Source checked 2026-12-15

## Result

A coordinator checks whether all the reports it received from the intersection with some earlier fast quorum could support one value at the highest reported ballot. Requiring the recovery quorum to meet every pair of fast quorums in a common acceptor prevents two different values from both passing that test.

## Where to check

§3.1, Observation 4 on printed p. 87 and the Quorum Requirement on p. 88 (PDF pp. 9–10). Figure 2 on p. 89 (PDF p. 11). Collision recovery begins in §3.2.

## Application to ConsensusFast

For each five-sender recovery view, retain every group that could have justified an earlier return. For a pair supporting different values, identify a common participant whose actual evidence would have to conflict. Count a report that can serve either group separately from a vote.

## Limits of the comparison

The paper permits crash and recovery failures. Its acceptors vote at most once per round. In the Byzantine setting a single shared identity can equivocate, and an honest report can omit the value.

## Questions using this paper

- [What does requiring the same five senders rule out?](../leads/exact-ack-group.md)
- [Can a vote rule out a second shared report?](../leads/guarded-reuse.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum families](../concepts/quorum-families.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Supporting group](../concepts/supporting-group.md) · [Threshold for recovering a prior decision](../concepts/recovery-threshold.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
