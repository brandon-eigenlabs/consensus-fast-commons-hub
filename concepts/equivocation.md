---
id: "equivocation"
title: "Equivocation"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["finwhale", "fast-tendermint"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: switches.md }
  - { rel: related, target: submissions/a7704e29.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/split-brain.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: motivates, target: leads/symbolic-vote.md }
---

# Equivocation

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A sender equivocates when it conveys incompatible statements on one subject to different recipients. Authenticated point-to-point delivery identifies the sender of each message. It still allows a faulty sender to tell two observers different things.

## Check the assumption

Give the two faulty voters different reports for each receiver. What must an honest voter say in both views?

[How many backup voters can change sides?](../switches.md)

## Questions to investigate

- [What makes an omitted vote recoverable?](../leads/symbolic-vote.md)

## Submission studies

- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted

## Papers

- [FinWhale: An Optimally Resilient 2 Rounds Terminating DAG Protocol](../papers/finwhale.md) (2026)
- [Fast Tendermint: Speeding Up a Foundational Consensus Protocol](../papers/fast-tendermint.md) (2026)

## Nearby concepts

[Non-equivocation](../concepts/non-equivocation.md) · [Binding a vote](../concepts/binding.md) · [Split-brain behavior](../concepts/split-brain.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Local knowledge](../concepts/local-knowledge.md)
