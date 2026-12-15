---
id: "relay-threshold"
title: "Relay thresholds"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["simple-it", "signature-free-simplex"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: witnesses.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/totality-delay.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: motivates, target: leads/cancel-relay.md }
  - { rel: related, target: negatives/cancel-overlap.md }
---

# Relay thresholds

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Original requests express facts about the senders. A relay can instead state that enough other requests arrived. With two faults, three distinct relays guarantee at least one honest relay. Follow its prerequisites back to the first honest participant and ask what evidence was required then.

## Check the assumption

What had to happen before the first honest participant repeated the request?

[Can five votes at one receiver be impossible at another?](../witnesses.md)

## Questions to investigate

- [Which request must precede the first honest cancellation relay?](../leads/cancel-relay.md)

## Counterexamples and limits

- [Four cancellation requests can coexist with five endorsements](../negatives/cancel-overlap.md)

## Papers

- [Simple-IT: Practical Low-Latency Signature-Free BFT Consensus](../papers/simple-it.md) (2026)
- [Simple and Fast Signature-Free Blockchain Consensus](../papers/signature-free-simplex.md) (2026)

## Nearby concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Neutral reports](../concepts/neutral-report.md) · [Causal paths](../concepts/causal-paths.md) · [Totality delay](../concepts/totality-delay.md) · [Evidence of origin](../concepts/origin-evidence.md)
