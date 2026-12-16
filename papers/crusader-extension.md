---
id: "crusader-extension"
title: "Brief Announcement: Extending Asynchronous Byzantine Agreement with Crusader Agreement"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/joint-binding.md }
  - { rel: motivates, target: leads/fragment-agreement.md }
  - { rel: motivates, target: leads/fragment-origin.md }
---

# Brief Announcement: Extending Asynchronous Byzantine Agreement with Crusader Agreement

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Mose Mizrahi Erbes, Roger Wattenhofer · 2025 · PODC 2025

[Primary source](https://arxiv.org/pdf/2502.02320v3#page=14) · [DOI 10.1145/3732772.3733502](https://doi.org/10.1145/3732772.3733502) · Source checked 2026-12-15

## Result

In PRA each party counts its own index and matching symbols from other parties. Two sets of n − t matches share at least n − 3t honest indices. Each shared sender sent the same symbol to both receivers. Matching at those indices forces the receivers’ values to agree. The later crusader protocol bounds collisions using a restriction on the number of distinct honest preliminary outputs.

## Where to check

PODC 2025, pp. 50–53. Use the full version, arXiv v3. See the code and reliable agreement definitions on pp. 4–5, §5.2, Protocol PRA and Theorem 5.4 on pp. 13–14, then Lemma 5.6 on p. 15.

## Application to ConsensusFast

For n = 7 and t = 2 the PRA construction needs a single coordinate to identify the value. To use smaller pieces, prove a stronger overlap, restrict the set of possible votes or show that the particular inference needs less than individual identification.

## Limits of the comparison

Reliable agreement only requires progress when the honest parties all acquire a common input. The symbol check by itself cannot guarantee termination on arbitrary proposals. The full extension uses additional protocols and allows a distinguished empty output in its agreement specification.

## Questions using this paper

- [When do two matching fragments rule out a common dissenting vote?](../leads/fragment-agreement.md)
- [How many matching labels force an honest sender to have voted for x?](../leads/fragment-origin.md)

## Concepts

[Erasure coding](../concepts/erasure-coding.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Binding a vote](../concepts/binding.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [External validity](../concepts/external-validity.md) · [Joint binding of vote fragments](../concepts/joint-binding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
