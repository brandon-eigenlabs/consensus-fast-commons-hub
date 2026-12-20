---
id: "decision-dependent-communication"
title: "How a decision changes later messages"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["limited-exchange"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: three-relays.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/totality-delay.md }
  - { rel: motivates, target: leads/send-after-return.md }
  - { rel: related, target: negatives/uncorrected-switch.md }
---

# How a decision changes later messages

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

An early return can affect the evidence available to a slower participant. Check whether a participant still sends its vote, recovery state and any needed correction after returning. An eventual delivery guarantee applies only to messages that someone sends.

## Check the assumption

If a participant returns before disclosing its state, how can another receiver justify a choice for recovery?

[Why three replies suffice after a switch](../three-relays.md)

## Questions to investigate

- [Which disclosures can a slower participant still obtain after a fast return?](../leads/send-after-return.md)

## Counterexamples and limits

- [An old vote may outlive a fast return](../negatives/uncorrected-switch.md)

## Submission studies

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Papers

- [Optimal simultaneous Byzantine Agreement, common knowledge and limited information exchange](../papers.md#limited-exchange) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/limited-exchange.md) (2026)

## Nearby concepts

[Order of local events](../concepts/event-order.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Totality delay](../concepts/totality-delay.md)
