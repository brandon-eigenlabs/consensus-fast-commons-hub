---
id: "checkpoint-order"
title: "Which orders can the membership test safely forget?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["dynamic-por", "timing-inversion"]
submissions: ["0dc2c432-e6cc-4e7b-8587-ff916a1bfc26", "01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c", "d956fac3-6377-457d-b8df-fc4b53911ad1", "188b4c04-e9fb-437f-b255-2f7a5ff05c86", "1f095b44-7c85-4c4a-8c7f-4e849db045ce"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/event-independence.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: negatives/prefix-guard.md }
---

# Which orders can the membership test safely forget?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Prefix audit

The send rule inspects validated advertisements and a fresh vote. One audit compares it with an exact sequence that includes a local checkpoint. A second comparison keeps only the first two advertisers. They can disagree about the same callbacks.

## What to test

At 3 and 4 put the predecessor first, then 0, then 1. Insert the checkpoint before each advertisement. Swap the last two advertisements. Recompute the first available action after every prefix before comparing the tests. Repeat with duplicate values and delayed validation.

## What the evidence must show

Prove which prefixes the real implementation can reach. For each pair proposed for pruning, check enabled actions in both orders and equality of relevant state after both. Preserve actual clocks and queue order if the claim concerns completion time.

## When to stop

Stop if the test holds the vote fixed despite an earlier enabled action, omits a checkpoint that changes the first send, or treats equality of one guard as equality of queue states.

## Known limitations

- [An extra checkpoint can spoil the literal pattern](../negatives/prefix-guard.md)

## Related submissions

- [0dc2c432 · A checkpoint and a different use of the empty code](../submissions/0dc2c432.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [d956fac3 · Vary backup delays with the first two or three advertisements](../submissions/d956fac3.md) · rejected
- [188b4c04 · Three reversible exchanges and a priority for the sender’s own roster](../submissions/188b4c04.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Research to consult

- [Dynamic Partial-Order Reduction for Model Checking Software](../papers/dynamic-por.md) (2005)
- [Timing Anomalies in Dynamically Scheduled Microprocessors](../papers/timing-inversion.md) (1999)

## Concepts

[Independence of events](../concepts/event-independence.md) · [Local knowledge](../concepts/local-knowledge.md) · [Order of local events](../concepts/event-order.md) · [Lean certificate and replay](../concepts/verification.md)

[Research question register](../data/leads.json)
