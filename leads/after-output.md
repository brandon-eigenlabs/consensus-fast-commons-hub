---
id: "after-output"
title: "Who supplies the missing bytes after a return?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["minicast", "minicast-rounds", "pullcast", "paired-witness-broadcast"]
submissions: ["ac2d77a2-0fab-4b84-bb54-f58ea5843c3e", "0dc2c432-e6cc-4e7b-8587-ff916a1bfc26", "6e19a967-1e75-42f9-b3dc-4400a8814054"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/early-stopping.md }
---

# Who supplies the missing bytes after a return?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation

An early acknowledgment might show that several reporters accepted the same digest. A lagging node still needs the value and a way to recognize it.

## What to test

Withhold all data from two parties. For every other party, list exactly which fragments remain retrievable from the moment of the first honest return. Repeat with the earliest participants no longer helping.

## What the evidence must show

Distinguish a theorem requiring every participant to stop from a theorem requiring every honest participant to return. Check both progress and validation when only the smaller set continues to serve data.

## When to stop

Stop if a receiver must count an unavailable value or all possible suppliers can stop before it obtains sufficient data.

## Related submissions

- [ac2d77a2 · Who should use the empty message?](../submissions/ac2d77a2.md) · rejected
- [0dc2c432 · A checkpoint and a different use of the empty code](../submissions/0dc2c432.md) · rejected
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected

## Research to consult

- [MiniCast: Minimizing the Communication Complexity of Reliable Broadcast](../papers.md#minicast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/minicast.md) (2025)
- [Towards Reliable Broadcast with Optimal Communication and Round Complexity](../papers.md#minicast-rounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/minicast-rounds.md) (2026)
- [Multivalued Consensus: General Adversaries Require More Communication](../papers.md#pullcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/pullcast.md) (2026)
- [Optimistic Reliable Broadcast in Three Steps](../papers.md#paired-witness-broadcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paired-witness-broadcast.md) (2026)

## Concepts

[Binding a vote](../concepts/binding.md) · [Information dispersal](../concepts/dispersal.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Early deciding and early stopping](../concepts/early-stopping.md)

[Research question register](../data/leads.json)
