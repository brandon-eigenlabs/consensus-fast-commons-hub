---
id: "flexible-paxos"
title: "Flexible Paxos: Quorum Intersection Revisited"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: motivates, target: leads/triple-view.md }
  - { rel: motivates, target: leads/row-combination.md }
---

# Flexible Paxos: Quorum Intersection Revisited

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Heidi Howard, Dahlia Malkhi, Alexander Spiegelman · 2017 · 20th International Conference on Principles of Distributed Systems (OPODIS 2016), article 25

[Primary source](https://arxiv.org/pdf/1608.06696) · [DOI 10.4230/LIPIcs.OPODIS.2016.25](https://doi.org/10.4230/LIPIcs.OPODIS.2016.25) · Source checked 2026-12-15

## Result

A later prepare quorum has to meet each earlier acceptance quorum in the proof. Two quorums serving the same phase may be disjoint. This lets an implementer trade the size of one phase against the other.

## Where to check

Author manuscript, Section 5, Theorem 2 and equation (3) on PDF page 10. The proceedings are dated 2017.

## Application to ConsensusFast

Write down the two actions a common participant must remember. A pair of early reports that never need to be compared could have different overlap requirements from a report and a recovery view.

## Limits of the comparison

The argument uses Paxos promises and crash failures. A lone common participant in an authenticated Byzantine execution could still lie or tell different peers different things.

## Questions using this paper

- [Does recovery actually need the same honest witness?](../leads/triple-view.md)
- [Can one positive voter combine reports from two different groups?](../leads/row-combination.md)

## Concepts

[Quorum intersection](../concepts/quorum-intersection.md) · [Quorum families](../concepts/quorum-families.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
