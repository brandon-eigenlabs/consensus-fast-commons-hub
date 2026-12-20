---
id: "callback-crossover"
title: "How much spacing actually reverses a pair of replies?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["timing-inversion", "homa", "fastpass"]
submissions: ["188b4c04-e9fb-437f-b255-2f7a5ff05c86", "42bb3623-0ead-41f8-bd32-4a9987f2c884", "d956fac3-6377-457d-b8df-fc4b53911ad1", "01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c", "1f095b44-7c85-4c4a-8c7f-4e849db045ce"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/critical-path-switch.md }
  - { rel: related, target: concepts/preemption-lag.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: negatives/spacing-cost.md }
---

# How much spacing actually reverses a pair of replies?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Queue experiment

A one-byte saving changes an upload by 80 ns per copy. A competing reply that reaches the receiver first can occupy a 40,000 ns callback. The same spacing can hold up a voter that needs the reserve reply.

## What to test

Replay the race between 3 and 5 at receiver 0 and the two needed votes at receiver 1. Hold other releases fixed. Sweep extra work in 500 ns steps on both sides of each order change. Then rerun complete paired suites, varying width and spacing separately and together.

## What the evidence must show

Separate the threshold for overtaking from the first changed acknowledgment and the first changed maximum. Use queue observations only to diagnose traces. Implement a bounded rule using facts available at the sender. Check losses and fresh samples as well as wins.

## When to stop

Stop if the rule reads another node’s queue, depends on a hidden behavior label, or saves one callback at the cost of a worse final maximum across the paired suites.

## Known limitations

- [A helpful wait at one receiver hurts another](../negatives/spacing-cost.md)

## Related submissions

- [188b4c04 · Three reversible exchanges and a priority for the sender’s own roster](../submissions/188b4c04.md) · rejected
- [42bb3623 · Packed · Shorten whole references at three backups](../submissions/42bb3623.md) · rejected
- [d956fac3 · Vary backup delays with the first two or three advertisements](../submissions/d956fac3.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Research to consult

- [Timing Anomalies in Dynamically Scheduled Microprocessors](../papers/timing-inversion.md) (1999)
- [Homa: A Receiver-Driven Low-Latency Transport Protocol Using Network Priorities](../papers/homa.md) (2018)
- [Fastpass: A Centralized “Zero-Queue” Datacenter Network](../papers/fastpass.md) (2014)

## Concepts

[Critical path switch](../concepts/critical-path-switch.md) · [Preemption lag](../concepts/preemption-lag.md) · [Queue headroom](../concepts/queue-headroom.md) · [Input pacing](../concepts/input-pacing.md) · [Paired comparison](../concepts/paired-comparison.md)

[Research question register](../data/leads.json)
