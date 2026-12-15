---
id: "excluded-fault"
title: "Excluding a known fault"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["threshold-decomposition", "heterogeneous-paxos"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: deferred.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: motivates, target: leads/known-outside.md }
  - { rel: related, target: negatives/inside-primary.md }
---

# Excluding a known fault

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

If one of two possible faults must lie outside a group, at most one fault can remain inside. A proof can make that conditional deduction without the observer being able to identify a faulty participant when it acts.

## Check the assumption

If the disputed vote is genuine and disagrees with the receiver, which other participant must be faulty?

[When does a vote with no value count?](../deferred.md)

## Questions to investigate

- [What if the deferred voter heard another primary advertisement?](../leads/known-outside.md)

## Counterexamples and limits

- [An unresolved symbol and the primary can use up the entire intersection](../negatives/inside-primary.md)

## Submission studies

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected

## Papers

- [Verification of Threshold-Based Distributed Algorithms by Decomposition to Decidable Logics](../papers/threshold-decomposition.md) (2019)
- [Heterogeneous Paxos: Technical Report](../papers/heterogeneous-paxos.md) (2020)

## Nearby concepts

[Possible fault sets](../concepts/fault-sets.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Local knowledge](../concepts/local-knowledge.md) · [Non-equivocation](../concepts/non-equivocation.md) · [Deferred votes](../concepts/deferred-vote.md)
