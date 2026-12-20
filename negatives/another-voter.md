---
id: "another-voter"
title: "A positive from a different sender can leave the conflict intact"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["fast-paxos", "threshold-decomposition", "aspen", "johnson-cliques", "small-bqs"]
submissions: []
report-sections: ["derives-from COMMONS.md#file-guard.json"]
relations:
  - { rel: derives-from, target: guard.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/guarded-reuse.md }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: related, target: concepts/priority-order.md }
---

# A positive from a different sender can leave the conflict intact

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Requiring a third positive from any convenient sender can leave the two common neutral reports untouched.

## Witness

With faulty 0 and 2, reporters 1 and 4 can each supply one immutable report to groups 01234 and 01246 in a regular support experiment. Participants 3 and 6 vote for different values. Only two of eight requirements block all conflicts. Each requires 4 to vote when 1 supplies a report.

## Scope

This test lets only 1 and 4 reuse a report. In the larger priority experiment, dropping the vote requirement at 1 leaves 49 compatible pairs of evidence words. These are local consistency checks that omit delivery order.

## Check the argument

- [Which vote prevents two reports from hiding a disagreement?](../guard.md)
- [Supporting data · guard.json](../COMMONS.md#file-guard.json)

## What to try next

[Can a vote rule out a second shared report?](../leads/guarded-reuse.md)

## Background

- [Fast Paxos](../papers.md#fast-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-paxos.md) (2006)
- [Verification of Threshold-Based Distributed Algorithms by Decomposition to Decidable Logics](../papers.md#threshold-decomposition) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/threshold-decomposition.md) (2019)
- [Aspen: Making Leaderless BFT Fast Paths Practical with Synchronized Clocks](../papers.md#aspen) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/aspen.md) (2026)
- [The Clique Structure of Johnson Graphs](../papers.md#johnson-cliques) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/johnson-cliques.md) (2022)
- [Small Byzantine Quorum Systems](../papers.md#small-bqs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/small-bqs.md) (2002)

## Concepts

[Supporting group](../concepts/supporting-group.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Reusing a group report](../concepts/row-reuse.md) · [Deferred votes](../concepts/deferred-vote.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Required explicit vote](../concepts/required-vote.md) · [Priority among omissions](../concepts/priority-order.md)
