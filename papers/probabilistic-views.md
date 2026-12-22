---
id: "probabilistic-views"
title: "Probabilistic Indistinguishability and the Quality of Validity in Byzantine Agreement"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/branch-replay.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: motivates, target: leads/middle-branch.md }
---

# Probabilistic Indistinguishability and the Quality of Validity in Byzantine Agreement

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Guy Goren, Yoram Moses, Alexander Spiegelman · 2022 · ACM AFT 2022

[Primary source](https://arxiv.org/pdf/2011.04719#page=8) · [DOI 10.1145/3558535.3559789](https://doi.org/10.1145/3558535.3559789) · Source checked 2026-12-15

## Result

For a fixed adversary strategy, project the execution tree onto one party’s local histories, retaining their reach probabilities. Two such projections that agree give that party the same probability of performing any specified local action.

## Where to check

Proceedings, pp. 111–125. In the linked manuscript see §4.2, Figure 1 and Definition 1 on PDF p. 8 and Lemma 2 on p. 9.

## Application to ConsensusFast

Distinguish replaying one particular return from claiming that two schedules give equal chances of returning x. An agreement contradiction can use a single common finite branch if it is realizable on both sides. A comparison of success probabilities would need more.

## Limits of the comparison

The lemma compares distributions of local histories. It supplies no fair extension in the challenge’s segmented trace model. Nor do separate matches for two participants guarantee that both histories can occur on the same branch.

## Questions using this paper

- [Can one recovery return be replayed on both sides?](../leads/middle-branch.md)

## Concepts

[Replaying one return](../concepts/branch-replay.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Local knowledge](../concepts/local-knowledge.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
