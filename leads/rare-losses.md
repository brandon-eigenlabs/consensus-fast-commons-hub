---
id: "rare-losses"
title: "How much can a higher win count hide?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["performance-profiles", "common-random-numbers", "tail-at-scale"]
submissions: ["42bb3623-0ead-41f8-bd32-4a9987f2c884", "01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c", "4629e43b-63c0-4669-bf3b-9926b899825b", "3cefc635-3d84-4bc0-a678-08a70e1a6983"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/performance-profile.md }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: negatives/wins-or-time.md }
---

# How much can a higher win count hide?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Paired replication

Shortening references at every backup can win more comparisons but lose more time overall. A fixed workload budget also leaves uncertainty about rare expensive outcomes.

## What to test

Keep ties as a separate count. Increase the allowed gap from zero until both policies cover the same fraction of paired suites. Then sum the exact savings and losses in nanoseconds. Repeat on new draws and vary when other senders’ proposals become available.

## What the evidence must show

Use identical workloads for competitors. Treat a full suite as the unit of comparison, account for all failed runs and compute each maximum before taking the paired difference. Distinguish the search sample from a fresh comparison.

## When to stop

Stop if a policy requires omitting failed suites, separate competitors receive different inputs, or a claimed bound on a production result uses only a sampling error estimate.

## Known limitations

- [A higher win count can hide a slower mean](../negatives/wins-or-time.md)

## Related submissions

- [42bb3623 · Packed · Shorten whole references at three backups](../submissions/42bb3623.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted

## Research to consult

- [Benchmarking Optimization Software with Performance Profiles](../papers.md#performance-profiles) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/performance-profiles.md) (2002)
- [Some Guidelines and Guarantees for Common Random Numbers](../papers.md#common-random-numbers) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/common-random-numbers.md) (1992)
- [The Tail at Scale](../papers.md#tail-at-scale) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/tail-at-scale.md) (2013)

## Concepts

[Performance profile](../concepts/performance-profile.md) · [Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Paired comparison](../concepts/paired-comparison.md) · [Sampling risk](../concepts/sampling-risk.md) · [Timing margin](../concepts/timing-margin.md) · [Progress estimation](../concepts/progress-estimation.md)

[Research question register](../data/leads.json)
