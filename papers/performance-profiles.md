---
id: "performance-profiles"
title: "Benchmarking Optimization Software with Performance Profiles"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/performance-profile.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: motivates, target: leads/rare-losses.md }
---

# Benchmarking Optimization Software with Performance Profiles

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Elizabeth D. Dolan, Jorge J. Moré · 2002 · Mathematical Programming 91(2)

[Primary source](https://arxiv.org/pdf/cs/0102001#page=3) · [DOI 10.1007/s101070100263](https://doi.org/10.1007/s101070100263) · Source checked 2026-12-15

## Result

The authors compare solvers against the fastest observed solver on each problem. The profile at a factor of one counts how often a solver attained the minimum, including ties. Larger factors show how often it was within that factor of the best.

## Where to check

Mathematical Programming 91(2), pp. 201–213. In the author preprint see §2, especially the performance ratio and cumulative distribution on PDF p. 3.

## Application to ConsensusFast

For two vote encodings, first count exact ties and unique wins. Then vary the tolerance and count the workloads close to the minimum. Compare that curve with the mean paired score difference and its largest contributions.

## Limits of the comparison

Changing the competitors can change the denominator. A profile over sampled suites and a distribution of absolute gaps in nanoseconds are different summaries. Neither replaces the official weighted score.

## Questions using this paper

- [How much can a higher win count hide?](../leads/rare-losses.md)

## Concepts

[Performance profile](../concepts/performance-profile.md) · [Paired comparison](../concepts/paired-comparison.md) · [Sampling risk](../concepts/sampling-risk.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
