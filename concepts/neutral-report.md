---
id: "neutral-report"
title: "Neutral reports"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["finwhale", "kudzu", "silence", "uniform-adopt-commit", "simple-it", "minimmit", "fast-tendermint-repairs", "small-bqs", "cheap-paxos"]
submissions: []
report-sections: ["related experiments-recovery.md#part-symbol"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/backup-switch.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: motivates, target: leads/symbolic-vote.md }
  - { rel: motivates, target: leads/switch-ack-binding.md }
  - { rel: motivates, target: leads/neutral-versus-absent.md }
  - { rel: motivates, target: leads/skip-handler.md }
  - { rel: motivates, target: leads/two-receivers.md }
  - { rel: motivates, target: leads/cancel-relay.md }
  - { rel: motivates, target: leads/guard-order.md }
  - { rel: related, target: negatives/unequal-priority.md }
  - { rel: related, target: negatives/local-refusal.md }
  - { rel: related, target: negatives/cancel-overlap.md }
  - { rel: related, target: negatives/early-pledge.md }
  - { rel: related, target: negatives/silent-report.md }
---

# Neutral reports

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

An unmarked final report states that the sender never marked its original vote as matching the primary’s advertisement. The report can help a learner rule out a conflicting fast decision. On its own it does not certify any particular value.

## Check the assumption

A peer has yet to reply. Could a delayed vote count against the value you want to keep?

[What does a deferred vote cost?](../experiments-recovery.md#part-symbol)

## Questions to investigate

- [What makes an omitted vote recoverable?](../leads/symbolic-vote.md)
- [What does a short acknowledgment certify after a switch?](../leads/switch-ack-binding.md)
- [When can silence stand in for a neutral report?](../leads/neutral-versus-absent.md)
- [Can a pledge replace one reply without binding an honest voter twice?](../leads/skip-handler.md)

[All related entries in the concept index](../concepts.md#neutral-report)

## Counterexamples and limits

- [Two reporters must agree on which omission has priority](../negatives/unequal-priority.md)
- [Five replies split 2, 2 and 1 can hide five votes for x elsewhere](../negatives/local-refusal.md)
- [Four cancellation requests can coexist with five endorsements](../negatives/cancel-overlap.md)
- [Three compatible followers can include a neutral pledger](../negatives/early-pledge.md)
- [One delayed endorsement can look neutral](../negatives/silent-report.md)

## Submission studies

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Papers

- [FinWhale: An Optimally Resilient 2 Rounds Terminating DAG Protocol](../papers.md#finwhale) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finwhale.md) (2026)
- [Kudzu: Fast and Simple High-Throughput BFT](../papers.md#kudzu) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/kudzu.md) (2025)
- [Silence](../papers.md#silence) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/silence.md) (2020)
- [Optimal Signature-Free Consensus Made Simple](../papers.md#uniform-adopt-commit) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/uniform-adopt-commit.md) (2026)
- [Simple-IT: Practical Low-Latency Signature-Free BFT Consensus](../papers.md#simple-it) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/simple-it.md) (2026)

[All related entries in the concept index](../concepts.md#neutral-report)

## Nearby concepts

[Adopting a preference](../concepts/adoption.md) · [Equivocation](../concepts/equivocation.md) · [Switching a backup vote](../concepts/backup-switch.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Binding a vote](../concepts/binding.md) · [Silence and null messages](../concepts/silence.md) · [Refusals and contrary votes](../concepts/refusals.md) · [Relay thresholds](../concepts/relay-threshold.md) · [Deferred votes](../concepts/deferred-vote.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Required explicit vote](../concepts/required-vote.md)
