---
id: "auxiliary-views"
title: "Two More Algorithms for Randomized Signature-Free Asynchronous Binary Byzantine Consensus with t < n/3 and O(n²) Messages and O(1) Round Expected Termination"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/auxiliary-vote.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/common-coin.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: motivates, target: leads/one-more-backer.md }
  - { rel: motivates, target: leads/pooled-receipts.md }
---

# Two More Algorithms for Randomized Signature-Free Asynchronous Binary Byzantine Consensus with t < n/3 and O(n²) Messages and O(1) Round Expected Termination

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Tyler Crain · 2020 · arXiv preprint 2002.08765

[Primary source](https://arxiv.org/pdf/2002.08765#page=13) · [DOI 10.48550/arXiv.2002.08765](https://doi.org/10.48550/arXiv.2002.08765) · Source checked 2026-12-15

## Result

A process forms a view from n − t distinct auxiliary senders whose values have local support. A singleton matching the strong coin lets it decide. Any other such set shares at least n − 2t senders, more than t, so a genuine sender carries that bit into the second view. A mixed view supports the coin and can leave its receiver undecided.

## Where to check

arXiv:2002.08765v1. See §3.4, Figure 5, lines 10–15 on PDF p. 13 and §3.4.1, Lemma 13 on PDF pp. 14–15. These refer to the algorithm with a strong common coin.

## Application to ConsensusFast

At seven participants and two faults, try two groups of five with only one genuine shared sender. Record the exact fact that survives the overlap. An explicit bit can force inclusion. An unresolved endorsement requires a separate argument before it can rule out a rival.

## Limits of the comparison

The auxiliary message carries a concrete bit and the receiver checks support from the broadcast primitive. The binary algorithm’s decision and expected round guarantees depend on its coin and broadcast assumptions. An advertisement or a placeholder for a later vote has different semantics.

## Questions using this paper

- [What can a disagreement prove when only two supporters remain?](../leads/one-more-backer.md)
- [Which facts survive when a sender’s private view is hidden?](../leads/pooled-receipts.md)

## Concepts

[Auxiliary vote](../concepts/auxiliary-vote.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Common randomness](../concepts/common-coin.md) · [Binding a vote](../concepts/binding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
