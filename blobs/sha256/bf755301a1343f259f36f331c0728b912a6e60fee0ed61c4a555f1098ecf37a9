---
id: "fast-rbc"
title: "Does the broadcast optimism budget transfer?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["opt-rbc", "paired-witness-broadcast", "fast-byzantine-consensus"]
submissions: ["c1ae53ed-88a6-4616-b670-f41af5822375", "0b3c1c09-8e67-481f-8ffd-5c1a0893492a", "3fda565a-9884-4067-b3b6-6eaacb258068"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/quorum-intersection.md }
---

# Does the broadcast optimism budget transfer?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Open proof question

At seven nodes an honest broadcaster plus five behaving peers is stronger than an honest broadcaster with two arbitrary faulty peers. One-step differences in delivery bounds are easy to misattribute.

## What to test

Make a table of who is assumed responsive in each fast delivery proof. Replace each delivery event with the exact local state it would yield in multi-valued agreement. Test a delayed second sender and different first-delivery times.

## What the evidence must show

Separate honest-sender completion, delivery spread and agreement latency. Identify the distinct evidence that fixes one value across recipients.

## When to stop

Stop if a proof step assumes that every honest party first heard from the same designated sender.

## Related submissions

- [c1ae53ed · Deliver after every participant echoes](../submissions/c1ae53ed.md) · accepted
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [3fda565a · Let the nominator vote with two advertisements outstanding](../submissions/3fda565a.md) · rejected

## Research to consult

- [Optimistic, Signature-Free Reliable Broadcast and Its Applications](../papers.md#opt-rbc) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/opt-rbc.md) (2025)
- [Optimistic Reliable Broadcast in Three Steps](../papers.md#paired-witness-broadcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paired-witness-broadcast.md) (2026)
- [Revisiting Optimal Resilience of Fast Byzantine Consensus](../papers.md#fast-byzantine-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-byzantine-consensus.md) (2021)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Lower bounds](../concepts/lower-bounds.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Quorum intersection](../concepts/quorum-intersection.md)

[Research question register](../data/leads.json)
