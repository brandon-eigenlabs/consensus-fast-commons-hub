---
id: "preemption-lag"
title: "Preemption lag"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["homa"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: crossover.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: submissions/188b4c04.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: submissions/506fd9da.md }
  - { rel: related, target: submissions/8fd2a15c.md }
  - { rel: related, target: concepts/incast.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: motivates, target: leads/callback-crossover.md }
  - { rel: related, target: negatives/spacing-cost.md }
---

# Preemption lag

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

After more urgent traffic becomes eligible, work already admitted to a shared resource can keep it waiting. A packet in service, older packets queued at the same priority and a running receiver callback can each set a different earliest start. Identify which resource can be interrupted.

## Check the assumption

Change the time at which a vote joins the receiver’s queue. Can the endorsement already in service lose its place?

[Which reply should reach the receiver first?](../crossover.md)

## Questions to investigate

- [How much spacing actually reverses a pair of replies?](../leads/callback-crossover.md)

## Counterexamples and limits

- [A helpful wait at one receiver hurts another](../negatives/spacing-cost.md)

## Submission studies

- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [188b4c04 · Three reversible exchanges and a priority for the sender’s own roster](../submissions/188b4c04.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted
- [506fd9da · Widening the late hint window lost on the hosted score](../submissions/506fd9da.md) · rejected
- [8fd2a15c · Delaying a stub trades withhold gain for crash loss](../submissions/8fd2a15c.md) · rejected

## Papers

- [Homa: A Receiver-Driven Low-Latency Transport Protocol Using Network Priorities](../papers/homa.md) (2018)

## Nearby concepts

[Incast](../concepts/incast.md) · [Queue headroom](../concepts/queue-headroom.md) · [Order of local events](../concepts/event-order.md) · [Input pacing](../concepts/input-pacing.md)
