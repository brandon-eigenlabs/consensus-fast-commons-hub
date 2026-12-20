---
id: "proof-experiments"
title: "Three votes and two rows can count the same sender twice"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["finite-counter-verification", "crusader-rounds"]
submissions: []
relations:
  - { rel: derives-from, target: proof-experiments.md }
  - { rel: motivates, target: leads/sender-mask.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-certificates.md }
---

# Three votes and two rows can count the same sender twice

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A count of three positive voters and two row senders does not certify five distinct participants.

## Witness

Fix three voters inside a roster of five. Of the ten possible pairs of row senders, six include one voter and three include two voters. Only the remaining pair adds two new identities. Repeating this for all ten choices of voters gives ten complete covers among one hundred pairs of sets.

## Scope

The example tests identity coverage. A real certificate must also check the actual rows and values. The reviewed implementation excludes voters from the count of additional row senders. A replacement cache must preserve those exclusions even if one faulty participant sends both kinds of message.

## Check the argument

- [When can a receiver use a shorter message?](../proof-experiments.md)

## What to try next

[Can an incremental sender mask preserve every certificate choice?](../leads/sender-mask.md)

## Background

- [Parameterized Verification of Asynchronous Round-Based Distributed Algorithms via Reduction to Finite-Counter Systems](../papers.md#finite-counter-verification) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finite-counter-verification.md) (2026)
- [On the Round Complexity of Asynchronous Crusader Agreement](../papers.md#crusader-rounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/crusader-rounds.md) (2024)

## Concepts

[Lean certificate and replay](../concepts/verification.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Decision evidence](../concepts/quorum-certificates.md)
