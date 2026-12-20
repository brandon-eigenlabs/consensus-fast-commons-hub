---
id: "unbound-origin"
title: "A reusable report alone cannot supply the last genuine origin"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["elastic-quorums", "reconfigurable-quorums", "heterogeneous-paxos"]
submissions: []
report-sections: ["derives-from experiments-recovery.md#part-deferred", "derives-from COMMONS.md#file-deferred.json"]
relations:
  - { rel: derives-from, target: experiments-recovery.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/three-groups.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: related, target: concepts/johnson-graph.md }
---

# A reusable report alone cannot supply the last genuine origin

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Letting a report act as a third origin for either value loses the distinction between membership and a binding statement.

## Witness

With faults 4 and 5, both observers can see reports from 1, 2 and 3 in 12345. The faulty senders supply both explicit positives. One fixed input from 1 prevents its report from completing the origin count twice. Dropping that test admits 12 compatible pairs out of 67,896 in this model.

## Scope

This finite comparison ignores what packets arrive when and omits the rest of the decision and recovery predicates. It evaluates an experimental rule.

## Check the argument

- [When does a vote with no value count?](../experiments-recovery.md#part-deferred)
- [Supporting data · deferred.json](../COMMONS.md#file-deferred.json)

## What to try next

[Can one report help three groups and supply a third origin?](../leads/three-groups.md)

## Background

- [Fast Paxos meets Erasure-Codes and Elastic Quorums](../papers.md#elastic-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/elastic-quorums.md) (2026)
- [Reconfigurable Heterogeneous Quorum Systems](../papers.md#reconfigurable-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/reconfigurable-quorums.md) (2023)
- [Heterogeneous Paxos: Technical Report](../papers.md#heterogeneous-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/heterogeneous-paxos.md) (2020)

## Concepts

[Reusing a group report](../concepts/row-reuse.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Quorum families](../concepts/quorum-families.md) · [Wire encoding](../concepts/wire-encoding.md) · [Supporting group](../concepts/supporting-group.md) · [Johnson graph](../concepts/johnson-graph.md)
