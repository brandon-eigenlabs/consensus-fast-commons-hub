---
id: "early-pledge"
title: "Three compatible followers can include a neutral pledger"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["silence", "common-case", "lamport-bounds", "null-messages"]
submissions: []
report-sections: ["derives-from COMMONS.md#file-early.json"]
relations:
  - { rel: derives-from, target: early.md }
  - { rel: derives-from, target: results-models.json }
  - { rel: motivates, target: leads/skip-handler.md }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
---

# Three compatible followers can include a neutral pledger

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

In the proposed early-pledge extension, accepting any three compatible follower records could let a different value survive recovery after a shortcut.

## Witness

Suppose honest 0 used the pledge to return x. Two faulty followers can mark y, and the honest skipped follower can have a neutral record. A rule counting neutral records as compatible would accept these three. The finite test finds 180 such profiles among 892 adversarial assignments.

## Scope

This example concerns a proposed extension. The proposed stronger test rejects all 892 wrong-value profiles. That result leaves the complete recovery invariant and progress argument open.

## Check the argument

- [Can an early pledge save a message handler?](../early.md)
- [Supporting data · early.json](../COMMONS.md#file-early.json)

## What to try next

[Can a pledge replace one reply without binding an honest voter twice?](../leads/skip-handler.md)

## Background

- [Silence](../papers.md#silence) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/silence.md) (2020)
- [Byzantine Consensus in the Common Case](../papers.md#common-case) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/common-case.md) (2019)
- [Lower Bounds on Consensus](../papers.md#lamport-bounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/lamport-bounds.md) (2000)
- [Null Messages, Information and Coordination](../papers.md#null-messages) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/null-messages.md) (2023)

## Concepts

[Silence and null messages](../concepts/silence.md) · [Causal paths](../concepts/causal-paths.md) · [Optimistic decisions](../concepts/fast-path.md) · [Neutral reports](../concepts/neutral-report.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md)
