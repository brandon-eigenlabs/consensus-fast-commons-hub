---
id: "wire-experiments"
title: "Two shorter hint schedules can slow each other down"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["enumerative", "finite-lossless", "bandwidth-headroom", "incast-jitter"]
submissions: []
report-sections: ["derives-from experiments-latency.md#part-wire-experiments", "derives-from COMMONS.md#file-wire-runs.json"]
relations:
  - { rel: derives-from, target: experiments-latency.md }
  - { rel: derives-from, target: results-runs.json }
  - { rel: motivates, target: leads/hint-coupling.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/incast.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/sensitivity-analysis.md }
---

# Two shorter hint schedules can slow each other down

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Adding two individually favorable mean changes can predict the wrong direction for a shared receiver queue.

## Witness

On the same 6,400 generated suites, changing sender 4 alone saved 50.9 ns on average. Changing sender 5 alone saved 54.3 ns. Together the changes cost 7,572.3 ns and slowed 6,339 suites. Relative to the additive prediction the interaction was 7,677.5 ns.

## Scope

These are paired model measurements under seed 173880. The model approximates packet lengths and tie handling. The aggregate establishes an interaction in that experiment. Locating the blocking packet needs a trace, and a production comparison needs a separate evaluation.

## Check the argument

- [When two shorter transmissions slow down the last return](../experiments-latency.md#part-wire-experiments)
- [Supporting data · wire-runs.json](../COMMONS.md#file-wire-runs.json)

## What to try next

[Can two faster hint schedules slow each other down?](../leads/hint-coupling.md)

## Background

- [Enumerative Source Encoding](../papers.md#enumerative) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/enumerative.md) (1973)
- [Optimal Lossless Data Compression: Non-Asymptotics and Asymptotics](../papers.md#finite-lossless) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finite-lossless.md) (2014)
- [Less Is More: Trading a Little Bandwidth for Ultra-Low Latency in the Data Center](../papers.md#bandwidth-headroom) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bandwidth-headroom.md) (2012)
- [Data Center TCP (DCTCP)](../papers.md#incast-jitter) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/incast-jitter.md) (2010)

## Concepts

[Hint streams](../concepts/hint-streaming.md) · [Paired comparison](../concepts/paired-comparison.md) · [Order of local events](../concepts/event-order.md) · [Timing margin](../concepts/timing-margin.md) · [Wire encoding](../concepts/wire-encoding.md) · [Incast](../concepts/incast.md) · [Queue headroom](../concepts/queue-headroom.md) · [Sensitivity analysis](../concepts/sensitivity-analysis.md)
