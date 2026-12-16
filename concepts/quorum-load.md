---
id: "quorum-load"
title: "Quorum load"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["quorum-load", "masking-load", "strong-efficiency", "probabilistic-quorums", "scalable-brb", "quoracle"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: queues.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/incast.md }
  - { rel: motivates, target: leads/concentration.md }
---

# Quorum load

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Under a distribution on eligible groups, each participant has an inclusion probability. The largest probability gives the load of this strategy. A family’s load is the least achievable value of that maximum. It measures frequency of use, even when members send different numbers of bytes.

## Check the assumption

Which receiver is asked to participate most often, and when does its queue determine the maximum?

[A queue that changed our prediction](../queues.md)

## Questions to investigate

- [When does concentrating the short role help?](../leads/concentration.md)

## Papers

- [The Load, Capacity, and Availability of Quorum Systems](../papers/quorum-load.md) (1998)
- [The Load and Availability of Byzantine Quorum Systems](../papers/masking-load.md) (2000)
- [Strong Efficiency Lower Bounds for Byzantine Agreement](../papers/strong-efficiency.md) (2026)
- [Probabilistic Quorum Systems](../papers/probabilistic-quorums.md) (2001)
- [Scalable Byzantine Reliable Broadcast](../papers/scalable-brb.md) (2019)

[All related entries in the concept index](../concepts.md#quorum-load)

## Nearby concepts

[Quorum families](../concepts/quorum-families.md) · [Order of local events](../concepts/event-order.md) · [Wire encoding](../concepts/wire-encoding.md) · [Sampling risk](../concepts/sampling-risk.md) · [Incast](../concepts/incast.md)
