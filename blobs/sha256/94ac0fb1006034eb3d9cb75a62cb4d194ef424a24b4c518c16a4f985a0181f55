---
id: "coded-brb-benchmark"
title: "From Bracha to Coded MBRB: Benchmarking Byzantine Reliable Broadcast Implementations"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: motivates, target: leads/coded-cost.md }
  - { rel: motivates, target: leads/queue-depth.md }
---

# From Bracha to Coded MBRB: Benchmarking Byzantine Reliable Broadcast Implementations

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Yenan Wang, Jesper Kullberg, Fabian Paglianno Persson, Elad Michael Schiller, Timothé Albouy · 2026 · arXiv preprint 2609.07521

[Primary source](https://arxiv.org/abs/2609.07521) · [DOI 10.48550/arXiv.2609.07521](https://doi.org/10.48550/arXiv.2609.07521) · Source checked 2026-12-15

## Result

In a shared implementation benchmark with a one-megabyte payload, the coded broadcast sent fewer bytes and more individual messages as committee size increased. The paper measures computation separately from the network experiments.

## Where to check

Version 1. Section 3, Table 3 on page 17. Section 4, Experiment 1, Figures 2–3 on pages 19–20 and Figures 5–7 on pages 22–23.

## Application to ConsensusFast

Record how many messages the slowest receiver processes, as well as total bytes. If a shortened vote needs a separate repair message, replay its arrival alongside the last votes and acknowledgments before predicting a latency improvement.

## Limits of the comparison

The measurements concern specific Go implementations, much larger messages and different fault models. Their observed crossover points give no numerical prediction for a 64-byte ConsensusFast input or its fixed processing charges.

## Questions using this paper

- [When does a coded broadcast reduce the last receiver’s delay?](../leads/coded-cost.md)
- [Which earlier receipt changes the slowest receiver?](../leads/queue-depth.md)

## Concepts

[Information dispersal](../concepts/dispersal.md) · [Wire encoding](../concepts/wire-encoding.md) · [Timing margin](../concepts/timing-margin.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Erasure coding](../concepts/erasure-coding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
