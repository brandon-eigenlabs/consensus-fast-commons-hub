---
id: "inside-primary"
title: "An unresolved symbol and the primary can use up the entire intersection"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["threshold-decomposition", "heterogeneous-paxos"]
submissions: []
report-sections: ["derives-from experiments-recovery.md#part-deferred", "derives-from COMMONS.md#file-deferred.json"]
relations:
  - { rel: derives-from, target: experiments-recovery.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/known-outside.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/quorum-intersection.md }
---

# An unresolved symbol and the primary can use up the entire intersection

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Counting a symbol toward an advertised value can fail when its group includes the primary.

## Witness

Let 0 and 2 be faulty. The first observer gets x from 01234. A second gets y from 0, 2, 5 and 6, and counts the symbol from 1 as a vote for y. The only honest member of the intersection voted for x. Admitting 0 in this model gives 2,829 compatible pairs out of 86,736.

## Scope

The example tests a proposed change to the five-sender evidence rule. The implementation requires the primary to be outside this group. Actual decisions also require validation and additional evidence.

## Check the argument

- [When does a vote with no value count?](../experiments-recovery.md#part-deferred)
- [Supporting data · deferred.json](../COMMONS.md#file-deferred.json)

## What to try next

[What if the deferred voter heard another primary advertisement?](../leads/known-outside.md)

## Background

- [Verification of Threshold-Based Distributed Algorithms by Decomposition to Decidable Logics](../papers.md#threshold-decomposition) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/threshold-decomposition.md) (2019)
- [Heterogeneous Paxos: Technical Report](../papers.md#heterogeneous-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/heterogeneous-paxos.md) (2020)

## Concepts

[Deferred votes](../concepts/deferred-vote.md) · [Excluding a known fault](../concepts/excluded-fault.md) · [Local knowledge](../concepts/local-knowledge.md) · [Possible fault sets](../concepts/fault-sets.md) · [Quorum intersection](../concepts/quorum-intersection.md)
