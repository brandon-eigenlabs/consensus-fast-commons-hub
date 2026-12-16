---
id: "code-core"
title: "Error-free Multi-valued Broadcast and Byzantine Agreement with Optimal Communication Complexity"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/joint-binding.md }
  - { rel: motivates, target: leads/fragment-agreement.md }
---

# Error-free Multi-valued Broadcast and Byzantine Agreement with Optimal Communication Complexity

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Arpita Patra · 2011 · OPODIS 2011

[Primary source](https://crypto.ethz.ch/publications/files/Patra11.pdf#page=7) · [DOI 10.1007/978-3-642-25873-2_4](https://doi.org/10.1007/978-3-642-25873-2_4) · Source checked 2026-12-15

## Result

In the asynchronous broadcast construction, an edge requires reciprocal reports of successful symbol checks. The proof first identifies a group whose honest members have the same message. For the next group it suffices to establish one correct coordinate per honest member. At least t + 1 such coordinates then determine the common message for each honest member of the final group.

## Where to check

OPODIS 2011, LNCS 7109, pp. 34–49. In the author copy see the graph definition on PDF p. 5, §2.1 on PDF p. 6, Lemma 22 on PDF p. 7 and Figure 1 on PDF p. 8.

## Application to ConsensusFast

An intermediate sender may know enough to supply one particular correct coordinate. Ask which further observations are needed before a receiver can conclude that sender held the whole candidate.

## Limits of the comparison

The graph relies on asynchronous broadcast of the underlying checks and verification of the proposed sets. A direct packet from one peer provides no guarantee that the other endpoint confirmed the comparison.

## Questions using this paper

- [When do two matching fragments rule out a common dissenting vote?](../leads/fragment-agreement.md)

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Erasure coding](../concepts/erasure-coding.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Relay thresholds](../concepts/relay-threshold.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Joint binding of vote fragments](../concepts/joint-binding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
