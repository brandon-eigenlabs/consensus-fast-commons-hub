---
id: "local-signer"
title: "Can the signer’s own vote replace one required remote vote?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["cheap-paxos", "small-bqs"]
submissions: ["3cefc635-3d84-4bc0-a678-08a70e1a6983", "36d15460-c822-41a4-a07a-3b23262b03d1"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/ack-binding.md }
---

# Can the signer’s own vote replace one required remote vote?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation

A genuine signer knows its own vote and cannot also send a neutral report. Another observer cannot assume that a signer who forwarded a statement is honest.

## What to test

Choose one signer common to the original and alternate groups for a label. Require that the signer itself supplied a direct vote. Track which facts survive when a different node sees an acknowledgment and starts recovery.

## What the evidence must show

Derive the identity and honesty of the local signer from the reachable state. Check both uses of an immutable report. A relayed assertion about another sender’s local state cannot discharge the same obligation.

## When to stop

Stop if the local voter can be outside a competing group, or the proof silently relies on honesty of an arbitrary remote signer.

## Related submissions

- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected

## Research to consult

- [Cheap Paxos](../papers/cheap-paxos.md) (2004)
- [Small Byzantine Quorum Systems](../papers/small-bqs.md) (2002)

## Concepts

[Required explicit vote](../concepts/required-vote.md) · [Local knowledge](../concepts/local-knowledge.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [What an acknowledgment confirms](../concepts/ack-binding.md)

[Research question register](../data/leads.json)
