---
id: "witness-count"
title: "A vote for the backup cannot supply a third supporter of the primary"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["paxos-commit", "auxiliary-views", "byzantine-quorums"]
submissions: []
relations:
  - { rel: derives-from, target: hidden.md }
  - { rel: derives-from, target: hidden.json }
  - { rel: derives-from, target: after-symbol.md }
  - { rel: motivates, target: leads/one-more-backer.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/recovery-threshold.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: related, target: concepts/auxiliary-vote.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/backup-switch.md }
---

# A vote for the backup cannot supply a third supporter of the primary

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Use the votes z, b and b at 1, 3 and 4, with 0 and 2 faulty. Let 5 commit to x. Sender 6 sends the report, and the other honest participants finish without a commitment.

## Witness

The b vote at 3 helps certify a second roster. Only 5 and 6 are genuine ordinary supporters of x in the example. Requiring three such supporters would need another argument.

## Scope

This checks a fact pattern with two faults. A proof must separately use the reported disagreement and the no-commit state to rule out a competing decision, or establish that this pattern cannot arise.

## Check the argument

- [What remains true when the vote is still hidden?](../hidden.md)
- [Supporting data · hidden.json](../hidden.json)
- [How long can a voter leave the value hidden?](../after-symbol.md)

## What to try next

[What can a disagreement prove when only two supporters remain?](../leads/one-more-backer.md)

## Background

- [Consensus on Transaction Commit](../papers.md#paxos-commit) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paxos-commit.md) (2006)
- [Two More Algorithms for Randomized Signature-Free Asynchronous Binary Byzantine Consensus with t < n/3 and O(n²) Messages and O(1) Round Expected Termination](../papers.md#auxiliary-views) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/auxiliary-views.md) (2020)
- [Byzantine Quorum Systems](../papers.md#byzantine-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/byzantine-quorums.md) (1998)

## Concepts

[Evidence carried into recovery](../concepts/recovery-evidence.md) · [Threshold for recovering a prior decision](../concepts/recovery-threshold.md) · [Excluding a known fault](../concepts/excluded-fault.md) · [Auxiliary vote](../concepts/auxiliary-vote.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Switching a backup vote](../concepts/backup-switch.md)
