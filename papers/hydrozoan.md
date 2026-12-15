---
id: "hydrozoan"
title: "Hydrozoan: Latency-Adaptive DAG Consensus under Mixed Byzantine and Crash Faults"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: motivates, target: leads/last-sender.md }
---

# Hydrozoan: Latency-Adaptive DAG Consensus under Mixed Byzantine and Crash Faults

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Qianyu Yu, Lefteris Kokoris-Kogias, Alberto Sonnino · 2026 · arXiv preprint 2609.25918

[Primary source](https://arxiv.org/abs/2609.25918) · [DOI 10.48550/arXiv.2609.25918](https://doi.org/10.48550/arXiv.2609.25918) · Source checked 2026-12-15

## Result

The basic and optimized DAG protocols let a fast and a regular decision rule run on the same history. The optimized variant combines n ≥ 3f + c + 2p − 1 and n ≥ 3f + 2c + 1 with a rule for handling equivocation evidence. Every later decision-round block has to preserve evidence for an earlier fast commit.

## Where to check

Section III for the network model. Section VI on pages 7–9. Appendix B, Lemmas 17–22 on pages 18–19. Appendix C, especially the trusted base on page 20.

## Application to ConsensusFast

At n = 7, f = 2 and c = 0 the optimized inequalities allow p = 1. Read the argument that fast evidence remains visible under later choices before proposing any shortcut based on six live senders.

## Limits of the comparison

A receiver can check signed DAG ancestry under partial synchrony. ConsensusFast lacks such transferable histories. The authors’ Lean liveness argument takes population and synchrony of later rounds as hypotheses, unlike the challenge’s segmented-trace termination proof.

## Questions using this paper

- [Can a receiver finish without a third message from one active sender?](../leads/last-sender.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Lean certificate and replay](../concepts/verification.md) · [Message delays](../concepts/communication-depth.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
