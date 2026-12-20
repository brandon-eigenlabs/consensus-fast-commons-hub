---
id: "spacing-cost"
title: "A helpful wait at one receiver hurts another"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["timing-inversion", "homa", "fastpass"]
submissions: []
relations:
  - { rel: derives-from, target: crossover.md }
  - { rel: derives-from, target: crossover.json }
  - { rel: derives-from, target: both-changes.md }
  - { rel: motivates, target: leads/callback-crossover.md }
  - { rel: related, target: concepts/critical-path-switch.md }
  - { rel: related, target: concepts/preemption-lag.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/paired-comparison.md }
---

# A helpful wait at one receiver hurts another

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Shorten a reply from 3 by a byte and delay it by 5,500 ns in each of two fixed queue segments. Receiver 0 needs 5. Receiver 1 needs 3 and 4.

## Witness

At 0 the acknowledgment advances by 40,000 ns. Conversely, 1 has to wait for 3. Two uploads and a download save only 240 ns there, leaving 5,260 ns of extra waiting.

## Scope

These are two examples. The sender cannot read either queue. The full paired replay found both wins and losses.

## Check the argument

- [Which reply should reach the receiver first?](../crossover.md)
- [Supporting data · crossover.json](../crossover.json)
- [Did the byte or the wait make the difference?](../both-changes.md)

## What to try next

[How much spacing actually reverses a pair of replies?](../leads/callback-crossover.md)

## Background

- [Timing Anomalies in Dynamically Scheduled Microprocessors](../papers/timing-inversion.md) (1999)
- [Homa: A Receiver-Driven Low-Latency Transport Protocol Using Network Priorities](../papers/homa.md) (2018)
- [Fastpass: A Centralized “Zero-Queue” Datacenter Network](../papers/fastpass.md) (2014)

## Concepts

[Critical path switch](../concepts/critical-path-switch.md) · [Preemption lag](../concepts/preemption-lag.md) · [Queue headroom](../concepts/queue-headroom.md) · [Input pacing](../concepts/input-pacing.md) · [Paired comparison](../concepts/paired-comparison.md)
