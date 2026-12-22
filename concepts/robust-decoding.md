---
id: "robust-decoding"
title: "Decoding with conflicting senders"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["sensor-ambiguity", "byzantine-functions"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/joint-binding.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: motivates, target: leads/third-symbol.md }
---

# Decoding with conflicting senders

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

For each set of identities that could be faulty, list what the honest senders could have meant. A decision based on the reports must be safe under every surviving explanation. A unique answer obtained by discarding a rival can fail this test if a faulty sender could have supplied the reason for discarding it.

## Questions to investigate

- [Can any two symbolic reports exclude a second answer?](../leads/third-symbol.md)

## Submission studies

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Papers

- [Distributed Source Coding in the Presence of Byzantine Sensors](../papers/sensor-ambiguity.md) (2008)
- [Byzantine Distributed Function Computation](../papers/byzantine-functions.md) (2025)

## Nearby concepts

[Confusability](../concepts/confusability.md) · [Possible fault sets](../concepts/fault-sets.md) · [Side information](../concepts/side-information.md) · [Joint binding of vote fragments](../concepts/joint-binding.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)
