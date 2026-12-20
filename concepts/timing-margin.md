---
id: "timing-margin"
title: "Timing margin"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["random-asynchrony", "coded-brb-benchmark", "list-schedules", "tail-at-scale", "interference-budget", "bandwidth-headroom", "delayed-replication"]
submissions: []
report-sections: ["related experiments-latency.md#part-timing-margin"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-latency.md }
  - { rel: related, target: submissions/6bf452f6.md }
  - { rel: related, target: submissions/ee5b274f.md }
  - { rel: related, target: submissions/bbbde05c.md }
  - { rel: related, target: submissions/0c7db132.md }
  - { rel: related, target: submissions/d22f3555.md }
  - { rel: related, target: submissions/28c427b2.md }
  - { rel: related, target: submissions/ee64fa09.md }
  - { rel: related, target: submissions/68086856.md }
  - { rel: related, target: submissions/5be852ee.md }
  - { rel: related, target: submissions/621a7454.md }
  - { rel: related, target: submissions/dd0de7e3.md }
  - { rel: related, target: submissions/597055b7.md }
  - { rel: related, target: submissions/218e05be.md }
  - { rel: related, target: submissions/c5810572.md }
  - { rel: related, target: submissions/14cb3cd2.md }
  - { rel: related, target: submissions/28602efb.md }
  - { rel: related, target: submissions/66b5ac53.md }
  - { rel: related, target: submissions/6a1f3ca7.md }
  - { rel: related, target: submissions/531e11b1.md }
  - { rel: related, target: submissions/0dc2c432.md }
  - { rel: related, target: submissions/3f2d46fd.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/418b1908.md }
  - { rel: related, target: submissions/d956fac3.md }
  - { rel: related, target: submissions/42bb3623.md }
  - { rel: related, target: submissions/fdc67f8d.md }
  - { rel: related, target: submissions/12d106f3.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/sensitivity-analysis.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/delayed-replica.md }
  - { rel: related, target: concepts/coverage-by-deadline.md }
  - { rel: motivates, target: leads/trailer-window.md }
  - { rel: motivates, target: leads/callback-order.md }
  - { rel: motivates, target: leads/coded-cost.md }
  - { rel: motivates, target: leads/queue-depth.md }
  - { rel: motivates, target: leads/first-offset.md }
  - { rel: motivates, target: leads/paired-tail.md }
  - { rel: motivates, target: leads/hint-coupling.md }
  - { rel: motivates, target: leads/two-early-rows.md }
  - { rel: motivates, target: leads/launch-margin.md }
  - { rel: motivates, target: leads/packet-order.md }
  - { rel: motivates, target: leads/rare-losses.md }
  - { rel: motivates, target: leads/sensitivity-mixture.md }
  - { rel: related, target: negatives/larger-gap.md }
  - { rel: related, target: negatives/joint-effects.md }
  - { rel: related, target: negatives/service-order.md }
  - { rel: related, target: negatives/wins-or-time.md }
  - { rel: related, target: negatives/timing-reversal.md }
  - { rel: related, target: negatives/wire-experiments.md }
---

# Timing margin

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

The margin between two local events measures how much their relative timing can change before their order reverses. For a choice that depends on a message arriving on opposite sides of a checkpoint in two schedules, inspect the smaller signed margin. A negative margin means at least one intended order already fails. No margin proves remote delivery or justifies a vote without validation.

## Check the assumption

How many bytes would move a particular delivery across the next handler boundary?

[How 25 bytes can change a vote](../experiments-latency.md#part-timing-margin)

## Questions to investigate

- [How much queue variation can a priority vote tolerate?](../leads/trailer-window.md)
- [Which events can a local checkpoint order?](../leads/callback-order.md)
- [When does a coded broadcast reduce the last receiver’s delay?](../leads/coded-cost.md)
- [Which earlier receipt changes the slowest receiver?](../leads/queue-depth.md)

[All related entries in the concept index](../concepts.md#timing-margin)

## Counterexamples and limits

- [A wider checkpoint margin can still miss the horizon more often](../negatives/larger-gap.md)
- [Discarding a slower change can hide a faster combination](../negatives/joint-effects.md)
- [Shortening a vote can delay the required acknowledgment](../negatives/service-order.md)
- [A higher win count can hide a slower mean](../negatives/wins-or-time.md)
- [More early finishes can still raise the worst time](../negatives/timing-reversal.md)

[All related entries in the concept index](../concepts.md#timing-margin)

## Submission studies

- [6bf452f6 · Limit padding to separate successive transmissions](../submissions/6bf452f6.md) · accepted
- [ee5b274f · Let a pending vote go ahead of a short row](../submissions/ee5b274f.md) · rejected
- [bbbde05c · Check row length and roster before waiting](../submissions/bbbde05c.md) · rejected
- [0c7db132 · Move a late value into an existing broadcast](../submissions/0c7db132.md) · accepted
- [d22f3555 · Use a smaller family alongside six-person certificates](../submissions/d22f3555.md) · rejected

[All related entries in the concept index](../concepts.md#timing-margin)

## Papers

- [Byzantine Consensus in the Random Asynchronous Model](../papers.md#random-asynchrony) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/random-asynchrony.md) (2025)
- [From Bracha to Coded MBRB: Benchmarking Byzantine Reliable Broadcast Implementations](../papers.md#coded-brb-benchmark) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/coded-brb-benchmark.md) (2026)
- [Bounds for Certain Multiprocessing Anomalies](../papers.md#list-schedules) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/list-schedules.md) (1966)
- [The Tail at Scale](../papers.md#tail-at-scale) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/tail-at-scale.md) (2013)
- [Robust Priority Assignment for Fixed Priority Real-Time Systems](../papers.md#interference-budget) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/interference-budget.md) (2007)

[All related entries in the concept index](../concepts.md#timing-margin)

## Nearby concepts

[Input pacing](../concepts/input-pacing.md) · [Progress estimation](../concepts/progress-estimation.md) · [Fallback and locks](../concepts/fallback.md) · [Order of local events](../concepts/event-order.md) · [Network assumptions](../concepts/network-assumptions.md) · [Paired comparison](../concepts/paired-comparison.md) · [Causal paths](../concepts/causal-paths.md) · [Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Sensitivity analysis](../concepts/sensitivity-analysis.md) · [Queue headroom](../concepts/queue-headroom.md) · [Delayed replication](../concepts/delayed-replica.md) · [Coverage by a deadline](../concepts/coverage-by-deadline.md)
