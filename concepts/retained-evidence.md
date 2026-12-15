---
id: "retained-evidence"
title: "Retaining evidence across stages"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["it-hotstuff", "fast-tendermint-repairs", "bolt-dumbo"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: witnesses.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: motivates, target: leads/retain-first.md }
  - { rel: related, target: negatives/erased-support.md }
---

# Retaining evidence across stages

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A report of progress at a later stage may imply that some earlier vote exists. For another observer to find that vote, an honest sender must keep the information and reveal it in the relevant reply. Check replies sent both before and after a local switch.

## Check the assumption

After a switch, which honest participant can still tell a second observer about x?

[Can five votes at one receiver be impossible at another?](../witnesses.md)

## Questions to investigate

- [What must a switching voter remember about its first vote?](../leads/retain-first.md)

## Counterexamples and limits

- [A single erased vote can hide an entire earlier stage](../negatives/erased-support.md)

## Submission studies

- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Papers

- [Information Theoretic HotStuff](../papers/it-hotstuff.md) (2021)
- [Revisiting Fast Tendermint: An Agreement Violation and Two Repairs](../papers/fast-tendermint-repairs.md) (2026)
- [Bolt-Dumbo Transformer: Asynchronous Consensus As Fast As the Pipelined BFT](../papers/bolt-dumbo.md) (2022)

## Nearby concepts

[Evidence carried into recovery](../concepts/recovery-evidence.md) · [Fallback and locks](../concepts/fallback.md) · [Adopting a preference](../concepts/adoption.md) · [Binding a vote](../concepts/binding.md) · [What an acknowledgment confirms](../concepts/ack-binding.md)
