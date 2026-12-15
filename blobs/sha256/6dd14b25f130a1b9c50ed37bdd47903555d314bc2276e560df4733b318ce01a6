---
id: "fast-flexible"
title: "Fast Flexible Paxos: Relaxing Quorum Intersection for Fast Paxos"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: motivates, target: leads/triple-view.md }
  - { rel: motivates, target: leads/two-histories.md }
---

# Fast Flexible Paxos: Relaxing Quorum Intersection for Fast Paxos

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Heidi Howard, Aleksey Charapko, Richard Mortier · 2021 · 22nd International Conference on Distributed Computing and Networking, pages 186–190

[Primary source](https://arxiv.org/pdf/2008.02671) · [DOI 10.1145/3427796.3427815](https://doi.org/10.1145/3427796.3427815) · Source checked 2026-12-15

## Result

Classic acceptance and preparation require pairwise intersection. For speculative rounds the condition involves a preparation quorum and two possible fast quorums together. The paper gives a correctness argument for this weaker collection of requirements.

## Where to check

Section 3, equations (11) and (12), and the safety argument in Section 4.

## Application to ConsensusFast

Start with a candidate later view and two rival stories about fast decisions. Write the three-way intersection before deciding which claims can be inferred from that view.

## Limits of the comparison

The fast quorum rule is for crash failures. At n = 7 three five-member quorums may share just one participant. That participant could be Byzantine, so the equation alone cannot establish a recovery choice here.

## Questions using this paper

- [Does recovery actually need the same honest witness?](../leads/triple-view.md)
- [Can two possible fault sets cover the common witnesses?](../leads/two-histories.md)

## Concepts

[Quorum families](../concepts/quorum-families.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Optimistic decisions](../concepts/fast-path.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
