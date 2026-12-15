---
id: "bottom-k"
title: "Tighter Estimation using Bottom-k Sketches"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/rank-ordering.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/rank-conditioning.md }
  - { rel: motivates, target: leads/diverse-predictions.md }
---

# Tighter Estimation using Bottom-k Sketches

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Edith Cohen, Haim Kaplan · 2008 · Proceedings of the VLDB Endowment 1(1)

[Primary source](https://www.vldb.org/pvldb/vol1/1453884.pdf#page=5) · [DOI 10.14778/1453856.1453884](https://doi.org/10.14778/1453856.1453884) · Source checked 2026-12-15

## Result

Condition on the kth smallest rank among all items except the item being tested. That item enters the bottom k exactly when its own rank is below the threshold. When it enters, the threshold is the next rank after the retained sample.

## Where to check

§3 on p. 215 (PDF p. 3) and §5 on p. 217 (PDF p. 5), under Rank Conditioning. The appendix in the linked file starts on p. 225.

## Application to ConsensusFast

Take k = 1. Hold the other eligible proposals fixed and call their minimum priority m. An independent uniform priority wins with probability m. Given that it wins, its priority is uniform below m. With seven leaders the competing minimum for the actual winner is the runner-up.

## Limits of the comparison

The paper uses rank conditioning to estimate weights. In the reply calculation, an eligibility set chosen using private validations could change the conditional distribution. An ordering of seven fixed proposals alone supplies no distribution for the private values.

## Questions using this paper

- [Can different priority orders cover more possible winners?](../leads/diverse-predictions.md)

## Concepts

[Proposal ranking](../concepts/rank-ordering.md) · [Sampling risk](../concepts/sampling-risk.md) · [Side information](../concepts/side-information.md) · [Conditioning on the competing rank](../concepts/rank-conditioning.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
