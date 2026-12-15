---
id: "correlated-selection"
title: "Optimality of Correlated Sampling Strategies"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/rank-ordering.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/hidden-slot.md }
  - { rel: motivates, target: leads/diverse-predictions.md }
---

# Optimality of Correlated Sampling Strategies

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Mohammad Bavarian, Badih Ghazi, Elad Haramaty, Pritish Kamath, Ronald L. Rivest, Madhu Sudan · 2020 · Theory of Computing 16, article 12

[Primary source](https://people.csail.mit.edu/rivest/pubs/BGHKX20.pdf#page=4) · [DOI 10.4086/toc.2020.v016a012](https://doi.org/10.4086/toc.2020.v016a012) · Source checked 2026-12-15

## Result

Two players choose elements from their own sets without communication. For sets obtained by independent inclusion with the same probability per element, the proof orders elements by the other player’s chance of selecting them. A shared order gives a best response for each side. MinHash uses a shared random permutation.

## Where to check

Definition 2.1 and Lemma 2.2 on pp. 4–5. The MinHash rule in Algorithm 2 on p. 11.

## Application to ConsensusFast

Condition on the true proposal and common setup. If the goal is that at least one peer chooses the proposal, try giving different peers different priority orders. A peer gains more from choosing a slot that all other peers are likely to miss. Compare a shared ordering with two opposite orderings on fresh lists.

## Limits of the comparison

The paper optimizes agreement between players. The prediction problem has a planted common target, a fixed number of private alternatives and a different objective. The error formula for independent random sets cannot be used as a probability of skipping a reply.

## Questions using this paper

- [Can different priority orders cover more possible winners?](../leads/diverse-predictions.md)

## Concepts

[Side information](../concepts/side-information.md) · [Sampling risk](../concepts/sampling-risk.md) · [Proposal ranking](../concepts/rank-ordering.md) · [Local knowledge](../concepts/local-knowledge.md) · [Hidden proposal slot](../concepts/hidden-slot.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
