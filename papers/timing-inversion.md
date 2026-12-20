---
id: "timing-inversion"
title: "Timing Anomalies in Dynamically Scheduled Microprocessors"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/critical-path-switch.md }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: motivates, target: leads/callback-crossover.md }
  - { rel: motivates, target: leads/checkpoint-order.md }
---

# Timing Anomalies in Dynamically Scheduled Microprocessors

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Thomas Lundqvist, Per Stenström · 1999 · IEEE RTSS 1999

[Primary source](https://tlundqvist.org/Publications/anomalies-rtss99/anomalies-rtss99.pdf#page=3) · [DOI 10.1109/REAL.1999.818824](https://doi.org/10.1109/REAL.1999.818824) · Source checked 2026-12-15

## Result

In a worked processor schedule, a cache hit frees a dependent instruction to compete for a shared execution unit. Its priority delays a second instruction on a longer chain. A cache miss avoids that conflict and the sequence finishes one cycle sooner.

## Where to check

Proceedings, pp. 12–21. Author copy §2.2, Figure 2 and the first anomaly on PDF pp. 3–4. The paragraph continuing on p. 4 explains why instruction C starts earlier after a miss.

## Application to ConsensusFast

Ask which other callback loses its place when the reserve vote gets a shorter encoding. If the delayed callback enables the acknowledgment, a smaller packet can increase the last required completion time.

## Limits of the comparison

The example concerns instruction issue and a particular priority rule. In the challenge the relevant resources include upload, download and a receiver’s serial callbacks. A reversal has to be traced through those resources.

## Questions using this paper

- [How much spacing actually reverses a pair of replies?](../leads/callback-crossover.md)
- [Which orders can the membership test safely forget?](../leads/checkpoint-order.md)

## Concepts

[Critical path switch](../concepts/critical-path-switch.md) · [Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Order of local events](../concepts/event-order.md) · [Causal paths](../concepts/causal-paths.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
