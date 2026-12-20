---
id: "known-outside"
title: "What if the deferred voter heard another primary advertisement?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["threshold-decomposition", "heterogeneous-paxos"]
submissions: ["36d15460-c822-41a4-a07a-3b23262b03d1", "505094bd-b3fb-4253-8398-f8b06f015c7c"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: negatives/inside-primary.md }
---

# What if the deferred voter heard another primary advertisement?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Two-case proof for one position

When an honest 1 heard a different advertisement, 0 was faulty. Keeping 0 outside the five then reduces the fault budget among the two explicit positives.

## What to test

Let 0 and 2 be faulty. Compare groups 01234 and 01256 and count the same message from 1 as support for two different values. Next require the group using the deferred message to omit 0 and enumerate the common honest positions again.

## What the evidence must show

Prove equality for every pair of ordinary and switching commitments. Make the argument using 0 conditional so that a receiver never needs to distinguish a faulty primary from a slow one.

## When to stop

Stop if an interpretation uses 0 inside the group while the proof charges 0 to a fault outside that group.

## Known limitations

- [An unresolved symbol and the primary can use up the entire intersection](../negatives/inside-primary.md)

## Related submissions

- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Research to consult

- [Verification of Threshold-Based Distributed Algorithms by Decomposition to Decidable Logics](../papers.md#threshold-decomposition) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/threshold-decomposition.md) (2019)
- [Heterogeneous Paxos: Technical Report](../papers.md#heterogeneous-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/heterogeneous-paxos.md) (2020)

## Concepts

[Deferred votes](../concepts/deferred-vote.md) · [Excluding a known fault](../concepts/excluded-fault.md) · [Local knowledge](../concepts/local-knowledge.md) · [Possible fault sets](../concepts/fault-sets.md) · [Quorum intersection](../concepts/quorum-intersection.md)

[Research question register](../data/leads.json)
