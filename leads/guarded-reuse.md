---
id: "guarded-reuse"
title: "Can a vote rule out a second shared report?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["fast-paxos", "threshold-decomposition", "aspen", "johnson-cliques", "small-bqs"]
submissions: ["4629e43b-63c0-4669-bf3b-9926b899825b", "3cefc635-3d84-4bc0-a678-08a70e1a6983", "36d15460-c822-41a4-a07a-3b23262b03d1", "0b3c1c09-8e67-481f-8ffd-5c1a0893492a"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: related, target: concepts/priority-order.md }
  - { rel: related, target: negatives/another-voter.md }
---

# Can a vote rule out a second shared report?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Finite evidence checked

Two groups of five with the same omitted sender share at least four positions. With two possible faults, an argument relying on at most one genuine shared report must exclude a second.

## What to test

Keep 2 outside both groups. Try reusing reports from 1 and 6. In a group containing 0 and 1, require an explicit positive for the chosen value from 1 whenever 6 reuses its label. Now exchange 1 and 2. Also check exact labels and every allowed alternative.

## What the evidence must show

Show that when both reporters are honest a required explicit positive rules out a report from that voter. If one is faulty, charge it to the fault budget. Check the cases where a symbol can replace the vote for a different purpose.

## When to stop

Stop if two honest senders can still cover the same intersection for opposite values, or the implementation accepts an unresolved symbol where the proof needs a positive.

## Known limitations

- [A positive from a different sender can leave the conflict intact](../negatives/another-voter.md)

## Related submissions

- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted

## Research to consult

- [Fast Paxos](../papers.md#fast-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-paxos.md) (2006)
- [Verification of Threshold-Based Distributed Algorithms by Decomposition to Decidable Logics](../papers.md#threshold-decomposition) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/threshold-decomposition.md) (2019)
- [Aspen: Making Leaderless BFT Fast Paths Practical with Synchronized Clocks](../papers.md#aspen) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/aspen.md) (2026)
- [The Clique Structure of Johnson Graphs](../papers.md#johnson-cliques) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/johnson-cliques.md) (2022)
- [Small Byzantine Quorum Systems](../papers.md#small-bqs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/small-bqs.md) (2002)

## Concepts

[Supporting group](../concepts/supporting-group.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Reusing a group report](../concepts/row-reuse.md) · [Deferred votes](../concepts/deferred-vote.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Required explicit vote](../concepts/required-vote.md) · [Priority among omissions](../concepts/priority-order.md)

[Research question register](../data/leads.json)
