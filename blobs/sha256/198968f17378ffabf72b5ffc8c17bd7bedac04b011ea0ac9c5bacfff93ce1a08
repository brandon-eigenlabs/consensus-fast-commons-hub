---
id: "matching-set"
title: "Error-Free Multi-Valued Consensus with Byzantine Failures"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/joint-binding.md }
  - { rel: motivates, target: leads/fragment-agreement.md }
---

# Error-Free Multi-Valued Consensus with Byzantine Failures

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Guanfeng Liang, Nitin Vaidya · 2011 · PODC 2011

[Primary source](https://arxiv.org/pdf/1101.3520v1#page=9) · [DOI 10.1145/1993806.1993809](https://doi.org/10.1145/1993806.1993809) · Source checked 2026-12-15

## Result

In each generation a processor sends its own indexed symbol to trusted peers and broadcasts which incoming symbols match its own codeword. In a mutually matching set of n − t processors, at least n − 2t honest members agree on those honest coordinates. They determine the input for that generation. Other processors check for inconsistencies before decoding.

## Where to check

PODC 2011, pp. 11–20. See arXiv v1, PDF pp. 2 and 6–9. Algorithm 1 is on PDF p. 7, printed p. 6. Lemmas 2 and 3 are on PDF p. 9, printed p. 8.

## Application to ConsensusFast

Record exactly which two receivers compared which symbols. A common group whose members checked each other can give a stronger guarantee than two independently assembled groups of the same size.

## Limits of the comparison

The algorithm uses a synchronous network, bit broadcast and a diagnosis stage. Lemma 2 establishes equality inside one mutually checked group. Two local counts of matching packets provide different evidence.

## Questions using this paper

- [When do two matching fragments rule out a common dissenting vote?](../leads/fragment-agreement.md)

## Concepts

[Erasure coding](../concepts/erasure-coding.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Binding a vote](../concepts/binding.md) · [Network assumptions](../concepts/network-assumptions.md) · [Joint binding of vote fragments](../concepts/joint-binding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
