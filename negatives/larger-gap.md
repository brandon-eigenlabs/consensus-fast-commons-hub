---
id: "larger-gap"
title: "A wider checkpoint margin can still miss the horizon more often"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["interference-budget", "bandwidth-headroom", "incast-jitter", "pacing-synchronization"]
submissions: []
relations:
  - { rel: derives-from, target: timing.md }
  - { rel: derives-from, target: timing.json }
  - { rel: derives-from, target: timing-reading.md }
  - { rel: motivates, target: leads/sensitivity-mixture.md }
  - { rel: related, target: concepts/sensitivity-analysis.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/paired-comparison.md }
---

# A wider checkpoint margin can still miss the horizon more often

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Compare retime with sharp. The smallest checkpoint crossing that can change an action or callback count rises from 700 ns to 1,120 ns.

## Witness

Across 17,948 single-width changes the count of histories reaching 154 ms or more increases from 104 to 119. Across 33,332 single-release changes the count falls from 349 to 330. The two rates agree between schedules when widths get 133/328 of the weight.

## Scope

Only the listed perturbations were tested. Simultaneous changes, a different horizon or a change in the weight of each opening can move the crossover.

## Check the argument

- [Which opening schedule leaves more room for delay?](../timing.md)
- [Supporting data · timing.json](../timing.json)
- [Which delays travel with the packet?](../timing-reading.md)

## What to try next

[When does a different mix of timing errors reverse the ranking?](../leads/sensitivity-mixture.md)

## Background

- [Robust Priority Assignment for Fixed Priority Real-Time Systems](../papers.md#interference-budget) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/interference-budget.md) (2007)
- [Less Is More: Trading a Little Bandwidth for Ultra-Low Latency in the Data Center](../papers.md#bandwidth-headroom) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bandwidth-headroom.md) (2012)
- [Data Center TCP (DCTCP)](../papers.md#incast-jitter) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/incast-jitter.md) (2010)
- [Understanding the Performance of TCP Pacing](../papers.md#pacing-synchronization) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/pacing-synchronization.md) (2000)

## Concepts

[Sensitivity analysis](../concepts/sensitivity-analysis.md) · [Timing margin](../concepts/timing-margin.md) · [Input pacing](../concepts/input-pacing.md) · [Order of local events](../concepts/event-order.md) · [Paired comparison](../concepts/paired-comparison.md)
