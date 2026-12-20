---
id: "pooled-receipts"
title: "Which facts survive when a sender’s private view is hidden?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["joint-views", "action-preconditions", "auxiliary-views", "paxos-commit"]
submissions: ["4629e43b-63c0-4669-bf3b-9926b899825b", "01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c", "42bb3623-0ead-41f8-bd32-4a9987f2c884", "cec3ed03-fe73-40a7-b2cf-f38f0c55750f", "62127452-f43a-4ced-ab2b-e6d071ab7f92", "1f095b44-7c85-4c4a-8c7f-4e849db045ce"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/distributed-knowledge.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/auxiliary-vote.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/ack-binding.md }
---

# Which facts survive when a sender’s private view is hidden?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Evidence audit

A marked sender may know the primary value it saw. The recipient of its short reply can have a different primary advertisement. The reply might still exclude a conflicting outcome even when it leaves the sender’s exact value unresolved.

## What to test

Keep the local input, packet order and choices fixed at one receiver. Change only the primary value seen by the endorser. Record three conclusions separately. Can the receiver name the hidden value, prevent a competing acknowledgment, or justify a later recovery proposal? Repeat after the sender discloses its exact vote.

## What the evidence must show

For a claim about executions, realize both histories under the same protocol and fault budget. For a claim about an abstract guard, give the exact sender facts and the implication they refute. Prove the positive implication on all admissible histories, including receivers with no early shortcut.

## When to stop

Stop if the alleged local proof pools another process’s private view, the two executions differ at the receiver, or a later disclosure is used to justify an earlier action.

## Related submissions

- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [42bb3623 · Packed · Shorten whole references at three backups](../submissions/42bb3623.md) · rejected
- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected
- [62127452 · Test the empty own vote at both backup senders](../submissions/62127452.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Research to consult

- [Knowledge and Common Knowledge in a Distributed Environment](../papers.md#joint-views) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/joint-views.md) (1990)
- [Relating Knowledge and Coordinated Action: The Knowledge of Preconditions Principle](../papers.md#action-preconditions) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/action-preconditions.md) (2016)
- [Two More Algorithms for Randomized Signature-Free Asynchronous Binary Byzantine Consensus with t < n/3 and O(n²) Messages and O(1) Round Expected Termination](../papers.md#auxiliary-views) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/auxiliary-views.md) (2020)
- [Consensus on Transaction Commit](../papers.md#paxos-commit) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paxos-commit.md) (2006)

## Concepts

[Distributed knowledge](../concepts/distributed-knowledge.md) · [Local knowledge](../concepts/local-knowledge.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Auxiliary vote](../concepts/auxiliary-vote.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [What an acknowledgment confirms](../concepts/ack-binding.md)

[Research question register](../data/leads.json)
