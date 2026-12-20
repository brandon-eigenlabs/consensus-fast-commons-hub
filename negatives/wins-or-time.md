---
id: "wins-or-time"
title: "A higher win count can hide a slower mean"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["performance-profiles", "common-random-numbers", "tail-at-scale"]
submissions: []
relations:
  - { rel: derives-from, target: tolerance.md }
  - { rel: derives-from, target: tolerance.json }
  - { rel: derives-from, target: queue-reading.md }
  - { rel: motivates, target: leads/rare-losses.md }
  - { rel: related, target: concepts/performance-profile.md }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/progress-estimation.md }
---

# A higher win count can hide a slower mean

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Compare selective and uniform shortening on the same 8,000 trials. The uniform policy wins 431, while its rival wins 83.

## Witness

The uniform policy gains 33,648 ns on its wins and loses 205,328 ns on its losses. It averages 21.46 ns slower despite the extra wins.

## Scope

The result depends on the sizes of the losses and which trials occur. It is a comparison on one distribution, with no promise that rare losses recur in production.

## Check the argument

- [Which vote would you make one byte shorter?](../tolerance.md)
- [Supporting data · tolerance.json](../tolerance.json)
- [Does saving a byte save time?](../queue-reading.md)

## What to try next

[How much can a higher win count hide?](../leads/rare-losses.md)

## Background

- [Benchmarking Optimization Software with Performance Profiles](../papers.md#performance-profiles) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/performance-profiles.md) (2002)
- [Some Guidelines and Guarantees for Common Random Numbers](../papers.md#common-random-numbers) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/common-random-numbers.md) (1992)
- [The Tail at Scale](../papers.md#tail-at-scale) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/tail-at-scale.md) (2013)

## Concepts

[Performance profile](../concepts/performance-profile.md) · [Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Paired comparison](../concepts/paired-comparison.md) · [Sampling risk](../concepts/sampling-risk.md) · [Timing margin](../concepts/timing-margin.md) · [Progress estimation](../concepts/progress-estimation.md)
