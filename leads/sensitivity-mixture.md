---
id: "sensitivity-mixture"
title: "When does a different mix of timing errors reverse the ranking?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["interference-budget", "bandwidth-headroom", "incast-jitter", "pacing-synchronization"]
submissions: ["3cefc635-3d84-4bc0-a678-08a70e1a6983", "0dc2c432-e6cc-4e7b-8587-ff916a1bfc26", "b5dd9db7-f8e9-4a04-81da-9422fb9a6997", "4629e43b-63c0-4669-bf3b-9926b899825b", "fdc67f8d-b55a-4ccd-8de0-7db47c01f733"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/sensitivity-analysis.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: negatives/larger-gap.md }
---

# When does a different mix of timing errors reverse the ranking?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Sensitivity experiment

One schedule can reduce failures from a shifted release yet increase failures from a changed advertisement width. Counting every parameter equally and counting each family of changes equally can recommend different schedules.

## What to test

For each schedule, hold one workload fixed per opening. Change a single ordinary advertisement by one byte or a single release step by 500 ns, in either direction. Divide each count by the number of tests in that family. Vary the weight on widths from zero to one. Find the crossover separately for local action changes and horizon misses.

## What the evidence must show

Specify the perturbations and denominators before comparing the results. Keep changed choices, extra callbacks and horizon misses distinct. For compound changes, run a separate test because one-component counts do not determine the joint effect. Verify correctness for every admissible order.

## When to stop

Stop if the preferred schedule depends on an unstated distribution, changing a parameter also changes the workload, or an experimental horizon is treated as a protocol deadline.

## Known limitations

- [A wider checkpoint margin can still miss the horizon more often](../negatives/larger-gap.md)

## Related submissions

- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [0dc2c432 · A checkpoint and a different use of the empty code](../submissions/0dc2c432.md) · rejected
- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [fdc67f8d · Spacing · Make room for an earlier group report](../submissions/fdc67f8d.md) · rejected

## Research to consult

- [Robust Priority Assignment for Fixed Priority Real-Time Systems](../papers.md#interference-budget) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/interference-budget.md) (2007)
- [Less Is More: Trading a Little Bandwidth for Ultra-Low Latency in the Data Center](../papers.md#bandwidth-headroom) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bandwidth-headroom.md) (2012)
- [Data Center TCP (DCTCP)](../papers.md#incast-jitter) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/incast-jitter.md) (2010)
- [Understanding the Performance of TCP Pacing](../papers.md#pacing-synchronization) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/pacing-synchronization.md) (2000)

## Concepts

[Sensitivity analysis](../concepts/sensitivity-analysis.md) · [Timing margin](../concepts/timing-margin.md) · [Input pacing](../concepts/input-pacing.md) · [Order of local events](../concepts/event-order.md) · [Paired comparison](../concepts/paired-comparison.md)

[Research question register](../data/leads.json)
