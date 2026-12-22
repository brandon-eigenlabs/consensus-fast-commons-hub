---
id: "decision-conditions"
title: "Decision preconditions"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["action-preconditions", "sync-early-rbc", "kudzu", "asymmetric-bosco", "scalable-accountability", "lamport-bounds", "uniform-adopt-commit", "fast-tendermint-repairs", "threshold-decomposition", "quorum-trees", "two-step-bounds", "flutter", "small-bqs", "fire", "knowledge-programs", "limited-exchange", "paxos-commit"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: four-acks.md }
  - { rel: related, target: submissions/5f1975e5.md }
  - { rel: related, target: submissions/0b3c1c09.md }
  - { rel: related, target: submissions/214b77e5.md }
  - { rel: related, target: submissions/41fd8e9a.md }
  - { rel: related, target: submissions/b94e35c4.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/early-stopping.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: concepts/backup-switch.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: related, target: concepts/priority-order.md }
  - { rel: motivates, target: leads/relay-target.md }
  - { rel: motivates, target: leads/row-combination.md }
  - { rel: motivates, target: leads/switch-ack-binding.md }
  - { rel: motivates, target: leads/two-receivers.md }
  - { rel: motivates, target: leads/local-commit.md }
  - { rel: motivates, target: leads/late-positive.md }
  - { rel: related, target: negatives/local-refusal.md }
  - { rel: related, target: negatives/relay-floor.md }
---

# Decision preconditions

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A fact that must hold before a particular action can preserve the specification. To test a proposed decision at an honest node, look for another legal history giving that node the same local view but requiring a different answer.

## Check the assumption

Which message justifies returning now to a voter who has yet to see the other recipients’ acknowledgments?

[Can a five-vote committee skip one acknowledgment?](../four-acks.md)

## Questions to investigate

- [Which receiver can use a relay that is one report short?](../leads/relay-target.md)
- [Can one positive voter combine reports from two different groups?](../leads/row-combination.md)
- [What does a short acknowledgment certify after a switch?](../leads/switch-ack-binding.md)
- [Can a mixed vote set justify a permanent refusal?](../leads/two-receivers.md)

[All related entries in the concept index](../concepts.md#decision-conditions)

## Counterexamples and limits

- [Five replies split 2, 2 and 1 can hide five votes for x elsewhere](../negatives/local-refusal.md)
- [An earlier relay can shift the slowest receiver](../negatives/relay-floor.md)

## Submission studies

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [214b77e5 · Vote and row thresholds ask different questions](../submissions/214b77e5.md) · rejected
- [41fd8e9a · Two early returns from different evidence](../submissions/41fd8e9a.md) · accepted
- [b94e35c4 · Use early-vote evidence and avoid a separate wait](../submissions/b94e35c4.md) · accepted

## Papers

- [Relating Knowledge and Coordinated Action: The Knowledge of Preconditions Principle](../papers.md#action-preconditions) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/action-preconditions.md) (2016)
- [Good-case Early-Stopping Latency of Synchronous Byzantine Reliable Broadcast: The Deterministic Case (Extended Version)](../papers.md#sync-early-rbc) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/sync-early-rbc.md) (2023)
- [Kudzu: Fast and Simple High-Throughput BFT](../papers.md#kudzu) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/kudzu.md) (2025)
- [Introduction to Consensus in Weakly Byzantine Asynchronous Environments](../papers.md#asymmetric-bosco) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/asymmetric-bosco.md) (2023)
- [Scalable Accountable Byzantine Agreement and Beyond](../papers.md#scalable-accountability) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/scalable-accountability.md) (2026)

[All related entries in the concept index](../concepts.md#decision-conditions)

## Nearby concepts

[Local knowledge](../concepts/local-knowledge.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Early deciding and early stopping](../concepts/early-stopping.md) · [Non-equivocation](../concepts/non-equivocation.md) · [Switching a backup vote](../concepts/backup-switch.md) · [Binding a vote](../concepts/binding.md) · [Adopting a preference](../concepts/adoption.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Refusals and contrary votes](../concepts/refusals.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Tentative acknowledgment](../concepts/tentative-ack.md) · [Priority among omissions](../concepts/priority-order.md)
