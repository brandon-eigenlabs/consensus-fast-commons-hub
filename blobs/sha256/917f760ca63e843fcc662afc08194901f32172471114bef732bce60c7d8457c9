---
id: "excluded-fault"
title: "Excluding a known fault"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["threshold-decomposition", "heterogeneous-paxos", "orcaella"]
submissions: []
report-sections: ["related experiments-recovery.md#part-deferred"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/recovery-threshold.md }
  - { rel: motivates, target: leads/known-outside.md }
  - { rel: motivates, target: leads/recover-six-from-five.md }
  - { rel: motivates, target: leads/one-more-backer.md }
  - { rel: related, target: negatives/witness-count.md }
  - { rel: related, target: negatives/five-report-split.md }
  - { rel: related, target: negatives/inside-primary.md }
---

# Excluding a known fault

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

If one of two possible faults must lie outside a group, at most one fault can remain inside. A proof can make that conditional deduction without the observer being able to identify a faulty participant when it acts.

## Check the assumption

If the disputed vote is genuine and disagrees with the receiver, which other participant must be faulty?

[When does a vote with no value count?](../experiments-recovery.md#part-deferred)

## Questions to investigate

- [What if the deferred voter heard another primary advertisement?](../leads/known-outside.md)
- [Can five reports preserve a decision made from six votes?](../leads/recover-six-from-five.md)
- [What can a disagreement prove when only two supporters remain?](../leads/one-more-backer.md)

## Counterexamples and limits

- [A vote for the backup cannot supply a third supporter of the primary](../negatives/witness-count.md)
- [Five reports can hide incompatible decisions from six voters](../negatives/five-report-split.md)
- [An unresolved symbol and the primary can use up the entire intersection](../negatives/inside-primary.md)

## Submission studies

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected

## Papers

- [Verification of Threshold-Based Distributed Algorithms by Decomposition to Decidable Logics](../papers.md#threshold-decomposition) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/threshold-decomposition.md) (2019)
- [Heterogeneous Paxos: Technical Report](../papers.md#heterogeneous-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/heterogeneous-paxos.md) (2020)
- [Orcaella: Hybrid Fault Tolerance with Client-Selectable Finality Latency](../papers.md#orcaella) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/orcaella.md) (2026)

## Nearby concepts

[Possible fault sets](../concepts/fault-sets.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Local knowledge](../concepts/local-knowledge.md) · [Non-equivocation](../concepts/non-equivocation.md) · [Deferred votes](../concepts/deferred-vote.md) · [Threshold for recovering a prior decision](../concepts/recovery-threshold.md)
