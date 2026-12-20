---
id: "joint-effects"
title: "Discarding a slower change can hide a faster combination"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["enumerative", "finite-lossless", "bandwidth-headroom", "incast-jitter"]
submissions: []
relations:
  - { rel: derives-from, target: timing.md }
  - { rel: derives-from, target: timing.json }
  - { rel: derives-from, target: timing-reading.md }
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

# Discarding a slower change can hide a faster combination

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Starting with 26a, restore coverage in the last two hints at 4, change the opening releases and widths, or do both.

## Witness

In 8,000 shuffled suites the coverage adjustment alone cost 18.99 ns on average. Pacing alone left the displayed mean unchanged. Together the two changes saved 48.41 ns relative to 26a.

## Scope

These are rounded means for one synthetic distribution. They cannot identify which receiver changed state first, and the observed interaction need not survive a change in the queue model.

## Check the argument

- [Which opening schedule leaves more room for delay?](../timing.md)
- [Supporting data · timing.json](../timing.json)
- [Which delays travel with the packet?](../timing-reading.md)

## What to try next

[Can two faster hint schedules slow each other down?](../leads/hint-coupling.md)

## Background

- [Enumerative Source Encoding](../papers.md#enumerative) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/enumerative.md) (1973)
- [Optimal Lossless Data Compression: Non-Asymptotics and Asymptotics](../papers.md#finite-lossless) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finite-lossless.md) (2014)
- [Less Is More: Trading a Little Bandwidth for Ultra-Low Latency in the Data Center](../papers.md#bandwidth-headroom) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bandwidth-headroom.md) (2012)
- [Data Center TCP (DCTCP)](../papers.md#incast-jitter) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/incast-jitter.md) (2010)

## Concepts

[Hint streams](../concepts/hint-streaming.md) · [Paired comparison](../concepts/paired-comparison.md) · [Order of local events](../concepts/event-order.md) · [Timing margin](../concepts/timing-margin.md) · [Wire encoding](../concepts/wire-encoding.md) · [Incast](../concepts/incast.md) · [Queue headroom](../concepts/queue-headroom.md) · [Sensitivity analysis](../concepts/sensitivity-analysis.md)
