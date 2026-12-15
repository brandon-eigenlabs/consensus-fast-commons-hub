---
id: "ocioracool"
title: "COOL Is Optimal in Error-Free Asynchronous Byzantine Agreement"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: motivates, target: leads/coordinate-binding.md }
---

# COOL Is Optimal in Error-Free Asynchronous Byzantine Agreement

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Jinyuan Chen · 2025 · arXiv preprint 2511.00263

[Primary source](https://arxiv.org/abs/2511.00263) · [DOI 10.48550/arXiv.2511.00263](https://doi.org/10.48550/arXiv.2511.00263) · Source checked 2026-12-15

## Result

OciorACOOL uses intermediate symbol and success reports from one unique-agreement instance to prepare another, even when some participants cannot finish the first instance. The reduction invokes one asynchronous binary agreement protocol.

## Where to check

Version 1. Algorithm 1, lines 3–17, and Algorithm 2 on pages 5–6. The discussion of progress from intermediate reports on pages 7–8, Theorem 3 on page 12 and Theorem 4 on page 17.

## Application to ConsensusFast

A receiver may have useful evidence before it has a complete ballot. Record which checks permit that evidence to start recovery, and prove separately that the recovery input is available when the first attempt stalls.

## Limits of the comparison

The reduction assumes a binary agreement instance and uses unanimity validity. The paper's code dimension is expressed in terms of t/3. A concrete seven-node, two-fault optimization needs its own integer parameters, local validation guarantee and message schedule.

## Questions using this paper

- [How many correct coordinates must two receivers share?](../leads/coordinate-binding.md)

## Concepts

[Information dispersal](../concepts/dispersal.md) · [Fallback and locks](../concepts/fallback.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Erasure coding](../concepts/erasure-coding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
