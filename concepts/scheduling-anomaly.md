---
id: "scheduling-anomaly"
title: "Scheduling anomaly"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["list-schedules", "common-random-numbers", "interference-budget", "pacing-synchronization", "timing-inversion"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: queue-reading.md }
  - { rel: related, target: submissions/4629e43b.md }
  - { rel: related, target: submissions/cec3ed03.md }
  - { rel: related, target: submissions/42bb3623.md }
  - { rel: related, target: submissions/188b4c04.md }
  - { rel: related, target: submissions/bc736549.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/performance-profile.md }
  - { rel: related, target: concepts/sensitivity-analysis.md }
  - { rel: related, target: concepts/critical-path-switch.md }
  - { rel: motivates, target: leads/packet-order.md }
  - { rel: motivates, target: leads/rare-losses.md }
  - { rel: related, target: negatives/service-order.md }
  - { rel: related, target: negatives/wins-or-time.md }
---

# Scheduling anomaly

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

An earlier arrival or a shorter task can change which item is served next. The final required item can then finish later, even with less work. Identify the first change in service order, which item moved ahead and whether the difference survived subsequent waits.

## Check the assumption

Which event starts earlier when a vote gets shorter, and which message must now wait behind it?

[Does saving a byte save time?](../queue-reading.md)

## Questions to investigate

- [When can a shorter vote delay agreement?](../leads/packet-order.md)
- [How much can a higher win count hide?](../leads/rare-losses.md)

## Counterexamples and limits

- [Shortening a vote can delay the required acknowledgment](../negatives/service-order.md)
- [A higher win count can hide a slower mean](../negatives/wins-or-time.md)

## Submission studies

- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected
- [42bb3623 · Packed · Shorten whole references at three backups](../submissions/42bb3623.md) · rejected
- [188b4c04 · Three reversible exchanges and a priority for the sender’s own roster](../submissions/188b4c04.md) · rejected
- [bc736549 · Open fallback after a bounded vote-quorum window](../submissions/bc736549.md) · accepted

## Papers

- [Bounds for Certain Multiprocessing Anomalies](../papers.md#list-schedules) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/list-schedules.md) (1966)
- [Some Guidelines and Guarantees for Common Random Numbers](../papers.md#common-random-numbers) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/common-random-numbers.md) (1992)
- [Robust Priority Assignment for Fixed Priority Real-Time Systems](../papers.md#interference-budget) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/interference-budget.md) (2007)
- [Understanding the Performance of TCP Pacing](../papers.md#pacing-synchronization) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/pacing-synchronization.md) (2000)
- [Timing Anomalies in Dynamically Scheduled Microprocessors](../papers/timing-inversion.md) (1999)

## Nearby concepts

[Order of local events](../concepts/event-order.md) · [Timing margin](../concepts/timing-margin.md) · [Causal paths](../concepts/causal-paths.md) · [Wire encoding](../concepts/wire-encoding.md) · [Paired comparison](../concepts/paired-comparison.md) · [Performance profile](../concepts/performance-profile.md) · [Sensitivity analysis](../concepts/sensitivity-analysis.md) · [Critical path switch](../concepts/critical-path-switch.md)
