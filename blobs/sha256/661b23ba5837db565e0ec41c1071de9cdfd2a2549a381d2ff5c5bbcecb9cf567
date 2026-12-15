---
id: "round-rigid-verification"
title: "Verification of Randomized Consensus Algorithms Under Round-Rigid Adversaries"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: motivates, target: leads/quiet-check.md }
  - { rel: motivates, target: leads/pace-counterfactual.md }
---

# Verification of Randomized Consensus Algorithms Under Round-Rigid Adversaries

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Nathalie Bertrand, Igor Konnov, Marijana Lazić, Josef Widder · 2019 · CONCUR 2019, LIPIcs 140

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.CONCUR.2019.33) · [DOI 10.4230/LIPIcs.CONCUR.2019.33](https://doi.org/10.4230/LIPIcs.CONCUR.2019.33) · Source checked 2026-12-15

## Result

Threshold automata let the authors reason about unbounded rounds through a single-round analysis. For their liveness argument, the scheduler only advances to the next round after processes finish the previous round.

## Where to check

Introduction, contribution statements on page 33:3 and the distinction between safety and probabilistic liveness.

## Application to ConsensusFast

Factor out a lemma stating exactly which one-round conditions give a positive chance of progress. Track how the argument extends across rounds, including delayed messages.

## Limits of the comparison

A restriction to round-rigid schedules needs justification in any new model. The challenge requires a proof for its segmented fair traces, including participants progressing at different rates.

## Questions using this paper

- [Can a local event release an already eligible row?](../leads/quiet-check.md)
- [Does a pacing rule still recover if useful arrival orders disappear?](../leads/pace-counterfactual.md)

## Concepts

[Lean certificate and replay](../concepts/verification.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Fallback and locks](../concepts/fallback.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
