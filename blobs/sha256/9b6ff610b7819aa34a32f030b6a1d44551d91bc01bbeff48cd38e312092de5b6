---
id: "relaxed-paxos"
title: "Relaxed Paxos: Quorum Intersection Revisited (Again)"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: motivates, target: leads/triple-view.md }
  - { rel: motivates, target: leads/two-histories.md }
---

# Relaxed Paxos: Quorum Intersection Revisited (Again)

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Heidi Howard, Richard Mortier · 2022 · 9th Workshop on Principles and Practice of Consistency for Distributed Data, pages 16–23

[Primary source](https://arxiv.org/pdf/2203.03058) · [DOI 10.1145/3517209.3524040](https://doi.org/10.1145/3517209.3524040) · Source checked 2026-12-15

## Result

A proposer reasons from the persistent register contents it has read. A table summarizes which values a previous quorum could still decide. The history can rule out a rival decision with less evidence than a fixed rule requiring intersection with all previous quorums.

## Where to check

Section 3.2, Rule 4 and the decision table in Figure 4. Section 4 relates these rules to Paxos.

## Application to ConsensusFast

For each recovery view, list the decisions that still fit its observations. Keep enough evidence to exclude a second value when two different explanations of a short report survive.

## Limits of the comparison

The model has persistent write-once registers. A Byzantine disclosure cannot automatically be treated as a permanent register shared by all readers. Only proven sender invariants justify eliminating possibilities.

## Questions using this paper

- [Does recovery actually need the same honest witness?](../leads/triple-view.md)
- [Can two possible fault sets cover the common witnesses?](../leads/two-histories.md)

## Concepts

[Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum families](../concepts/quorum-families.md) · [Lean certificate and replay](../concepts/verification.md) · [Optimistic decisions](../concepts/fast-path.md) · [Local knowledge](../concepts/local-knowledge.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
