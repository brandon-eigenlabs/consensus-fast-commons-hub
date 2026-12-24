---
id: "critical-path-switch"
title: "Critical path switch"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["timing-inversion", "fastpass"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: crossover.md }
  - { rel: related, target: submissions/cec3ed03.md }
  - { rel: related, target: submissions/42bb3623.md }
  - { rel: related, target: submissions/188b4c04.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: submissions/661eb2a3.md }
  - { rel: related, target: submissions/b3645ab2.md }
  - { rel: related, target: submissions/93797541.md }
  - { rel: related, target: submissions/a7915086.md }
  - { rel: related, target: submissions/c5470785.md }
  - { rel: related, target: submissions/515e2a05.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/performance-profile.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/quorum-choice.md }
  - { rel: motivates, target: leads/callback-crossover.md }
  - { rel: motivates, target: leads/last-receiver.md }
  - { rel: related, target: negatives/spacing-cost.md }
---

# Critical path switch

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

An earlier callback can move one receiver off the longest chain of required work. Another chain then sets the finish time. Track the last required receiver under both schedules and also check for a change in the predecessor that held up the same receiver.

## Check the assumption

The first receiver saves 40,000 ns. Why does the last completion move by only 9,360 ns?

[Which reply should reach the receiver first?](../crossover.md)

## Questions to investigate

- [How much spacing actually reverses a pair of replies?](../leads/callback-crossover.md)
- [Can changing one byte help a receiver that lacks a vote?](../leads/last-receiver.md)

## Counterexamples and limits

- [A helpful wait at one receiver hurts another](../negatives/spacing-cost.md)

## Submission studies

- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected
- [42bb3623 · Packed · Shorten whole references at three backups](../submissions/42bb3623.md) · rejected
- [188b4c04 · Three reversible exchanges and a priority for the sender’s own roster](../submissions/188b4c04.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted
- [661eb2a3 · Remove the sixth-vote deferral](../submissions/661eb2a3.md) · accepted

[All related entries in the concept index](../concepts.md#critical-path-switch)

## Papers

- [Timing Anomalies in Dynamically Scheduled Microprocessors](../papers/timing-inversion.md) (1999)
- [Fastpass: A Centralized “Zero-Queue” Datacenter Network](../papers/fastpass.md) (2014)

## Nearby concepts

[Causal paths](../concepts/causal-paths.md) · [Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Performance profile](../concepts/performance-profile.md) · [Queue headroom](../concepts/queue-headroom.md) · [Choosing among valid quorums](../concepts/quorum-choice.md)
