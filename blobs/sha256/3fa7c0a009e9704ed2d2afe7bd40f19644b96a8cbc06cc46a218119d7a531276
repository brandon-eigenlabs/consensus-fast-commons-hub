---
id: "adaptive-bqs"
title: "Exploring Adaptive Byzantine Quorum Systems to Improve Latency in the WAN"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-choice.md }
  - { rel: related, target: concepts/indirect-certificate.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: motivates, target: leads/last-receiver.md }
---

# Exploring Adaptive Byzantine Quorum Systems to Improve Latency in the WAN

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Linus Gnan, Rüdiger Kapitza, Christian Berger · 2026 · arXiv preprint 2609.39715v1

[Primary source](https://arxiv.org/pdf/2609.39715v1#page=8) · [DOI 10.48550/arXiv.2609.39715](https://doi.org/10.48550/arXiv.2609.39715) · Source checked 2026-12-24

## Result

The design keeps the quorum rules that governed each past decision. Checking old signers under a new configuration can reject a genuine proof or admit an insufficient one. In a simulation with 16 replicas and three faults tolerated, a two-step pattern reduced latency at the leader relative to the threshold baseline while some clients waited longer.

## Where to check

Version 1, §4, Problem 3 on pp. 7–8 and Table 1 on p. 8. See §5.5 and Figure 7 on p. 13.

## Application to ConsensusFast

Keep the label that the signer actually acknowledged when checking an earlier commitment. Then measure when each receiving participant can act. An earlier sender completion may still leave another receiver waiting for an interpretable acknowledgment.

## Limits of the comparison

This preprint studies reconfiguration, signed evidence and a simulated wide-area deployment. The seven-member challenge has a fixed committee. Distinct labels there describe different evidence within one execution, without any view change.

## Questions using this paper

- [Can changing one byte help a receiver that lacks a vote?](../leads/last-receiver.md)

## Concepts

[Choosing among valid quorums](../concepts/quorum-choice.md) · [What an earlier certificate proves](../concepts/indirect-certificate.md) · [Quorum families](../concepts/quorum-families.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Progress estimation](../concepts/progress-estimation.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
