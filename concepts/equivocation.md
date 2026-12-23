---
id: "equivocation"
title: "Equivocation"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["finwhale", "fast-tendermint", "federated-quorums", "bft-forensics", "scalable-accountability", "fast-tendermint-repairs", "accountable-monadbft", "byz-generals", "bchain"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: switches.md }
  - { rel: related, target: submissions/a7704e29.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/split-brain.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: motivates, target: leads/symbolic-vote.md }
  - { rel: motivates, target: leads/shared-row-budget.md }
  - { rel: motivates, target: leads/neutral-versus-absent.md }
  - { rel: motivates, target: leads/two-receivers.md }
  - { rel: related, target: negatives/local-refusal.md }
  - { rel: related, target: negatives/two-extensions.md }
  - { rel: related, target: negatives/silent-report.md }
---

# Equivocation

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A sender equivocates when it conveys incompatible statements on one subject to different recipients. Authenticated point-to-point delivery identifies the sender of each message. It still allows a faulty sender to tell two observers different things.

## Check the assumption

Give the two faulty voters different reports for each receiver. What must an honest voter say in both views?

[How many backup voters can change sides?](../switches.md)

## Questions to investigate

- [What makes an omitted vote recoverable?](../leads/symbolic-vote.md)
- [Which additional roster can a row safely name?](../leads/shared-row-budget.md)
- [When can silence stand in for a neutral report?](../leads/neutral-versus-absent.md)
- [Can a mixed vote set justify a permanent refusal?](../leads/two-receivers.md)

## Counterexamples and limits

- [Five replies split 2, 2 and 1 can hide five votes for x elsewhere](../negatives/local-refusal.md)
- [Two safe-looking extensions fail together](../negatives/two-extensions.md)
- [One delayed endorsement can look neutral](../negatives/silent-report.md)

## Submission studies

- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Papers

- [FinWhale: An Optimally Resilient 2 Rounds Terminating DAG Protocol](../papers.md#finwhale) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finwhale.md) (2026)
- [Fast Tendermint: Speeding Up a Foundational Consensus Protocol](../papers.md#fast-tendermint) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-tendermint.md) (2026)
- [Federated Byzantine Quorum Systems](../papers.md#federated-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/federated-quorums.md) (2019)
- [BFT Protocol Forensics](../papers.md#bft-forensics) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bft-forensics.md) (2021)
- [Scalable Accountable Byzantine Agreement and Beyond](../papers.md#scalable-accountability) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/scalable-accountability.md) (2026)

[All related entries in the concept index](../concepts.md#equivocation)

## Nearby concepts

[Non-equivocation](../concepts/non-equivocation.md) · [Binding a vote](../concepts/binding.md) · [Split-brain behavior](../concepts/split-brain.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Local knowledge](../concepts/local-knowledge.md) · [Neutral reports](../concepts/neutral-report.md) · [Refusals and contrary votes](../concepts/refusals.md) · [Deferred votes](../concepts/deferred-vote.md)
