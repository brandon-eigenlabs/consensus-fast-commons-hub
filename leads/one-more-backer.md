---
id: "one-more-backer"
title: "What can a disagreement prove when only two supporters remain?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["paxos-commit", "auxiliary-views", "byzantine-quorums"]
submissions: ["01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c", "505094bd-b3fb-4253-8398-f8b06f015c7c", "36d15460-c822-41a4-a07a-3b23262b03d1", "42bb3623-0ead-41f8-bd32-4a9987f2c884", "1f095b44-7c85-4c4a-8c7f-4e849db045ce"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/recovery-threshold.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: related, target: concepts/auxiliary-vote.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/backup-switch.md }
  - { rel: related, target: negatives/witness-count.md }
---

# What can a disagreement prove when only two supporters remain?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Recovery experiment

A voter can change its commitment. Counting its earlier vote requires evidence that the old vote still matters. Conversely a disclosed disagreement can rule out a case without contributing a third matching vote.

## What to test

At seven senders let 5 and 6 be the two ordinary supporters outside 0 and 1. Test the three sets obtained by adding 0, 1 and a distinct follower d separately. If neither supporter is honest, all three added senders must be honest. Give 1 and d unequal explicit votes and a terminal no-commit disclosure from d. Trace exactly which competing outcomes this excludes.

## What the evidence must show

Give each added sender its own distinct-sender threshold proof. Justify why the competing outcome requires compatible votes from 1 and d, accounting for a possible switch and for reports that carry no vote. Prove that a genuine recovering node eventually receives every required disclosure.

## When to stop

Stop if the allegedly terminal record is inferred from silence, d already belongs to the two supporters, or the contradiction assumes the very support it is meant to prove.

## Known limitations

- [A vote for the backup cannot supply a third supporter of the primary](../negatives/witness-count.md)

## Related submissions

- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [42bb3623 · Packed · Shorten whole references at three backups](../submissions/42bb3623.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Research to consult

- [Consensus on Transaction Commit](../papers.md#paxos-commit) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paxos-commit.md) (2006)
- [Two More Algorithms for Randomized Signature-Free Asynchronous Binary Byzantine Consensus with t < n/3 and O(n²) Messages and O(1) Round Expected Termination](../papers.md#auxiliary-views) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/auxiliary-views.md) (2020)
- [Byzantine Quorum Systems](../papers.md#byzantine-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/byzantine-quorums.md) (1998)

## Concepts

[Evidence carried into recovery](../concepts/recovery-evidence.md) · [Threshold for recovering a prior decision](../concepts/recovery-threshold.md) · [Excluding a known fault](../concepts/excluded-fault.md) · [Auxiliary vote](../concepts/auxiliary-vote.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Switching a backup vote](../concepts/backup-switch.md)

[Research question register](../data/leads.json)
