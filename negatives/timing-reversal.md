---
id: "timing-reversal"
title: "More early finishes can still raise the worst time"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["lamport-bounds", "common-case"]
submissions: []
report-sections: ["derives-from experiments-scoring.md#part-schedules", "derives-from COMMONS.md#file-schedules.json", "derives-from experiments-latency.md#part-phase", "derives-from COMMONS.md#file-phase.json"]
relations:
  - { rel: derives-from, target: experiments-scoring.md }
  - { rel: derives-from, target: results-runs.json }
  - { rel: derives-from, target: experiments-latency.md }
  - { rel: derives-from, target: results-models.json }
  - { rel: motivates, target: leads/launch-margin.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/sampling-risk.md }
---

# More early finishes can still raise the worst time

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Counting faster executions can favor a design that loses on the weighted score.

## Witness

In a sample of 9,000 paired suites, changing from the first adjustment to the spaced design improves 3,797 split-brain executions and 1,000 withholding executions. Only 128 withholding executions get slower. The weighted result is worse twice, by 208 and 352 ns, and identical everywhere else.

## Scope

The calculation concerns modeled costs and sampled validation ranks. The score uses a maximum for each behavior. Observations about individual executions cannot substitute for those maxima, and a synthetic comparison cannot establish a production score.

## Check the argument

- [The same average can hide different delays](../experiments-scoring.md#part-schedules)
- [Supporting data · schedules.json](../COMMONS.md#file-schedules.json)
- [How much time can a sender lose?](../experiments-latency.md#part-phase)
- [Supporting data · phase.json](../COMMONS.md#file-phase.json)

## What to try next

[Which order changes actually move the last decision?](../leads/launch-margin.md)

## Background

- [Lower Bounds on Consensus](../papers.md#lamport-bounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/lamport-bounds.md) (2000)
- [Byzantine Consensus in the Common Case](../papers.md#common-case) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/common-case.md) (2019)

## Concepts

[Timing margin](../concepts/timing-margin.md) · [Paired comparison](../concepts/paired-comparison.md) · [Order of local events](../concepts/event-order.md) · [Input pacing](../concepts/input-pacing.md) · [Causal paths](../concepts/causal-paths.md) · [Sampling risk](../concepts/sampling-risk.md)
