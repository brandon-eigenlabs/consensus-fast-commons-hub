---
id: "relay-threshold"
title: "Relay thresholds"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["simple-it", "signature-free-simplex", "bracha-dolev", "code-core"]
submissions: []
report-sections: ["related experiments-recovery.md#part-witnesses"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/totality-delay.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/implicit-evidence.md }
  - { rel: motivates, target: leads/cancel-relay.md }
  - { rel: motivates, target: leads/identify-relay.md }
  - { rel: related, target: negatives/fixed-relay.md }
  - { rel: related, target: negatives/cancel-overlap.md }
---

# Relay thresholds

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Original requests express facts about the senders. A relay can instead state that enough other requests arrived. With two faults, three distinct relays guarantee at least one honest relay. Follow its prerequisites back to the first honest participant and ask what evidence was required then.

## Check the assumption

What had to happen before the first honest participant repeated the request?

[Can five votes at one receiver be impossible at another?](../experiments-recovery.md#part-witnesses)

## Questions to investigate

- [Which request must precede the first honest cancellation relay?](../leads/cancel-relay.md)
- [Must a receiver identify the honest relay?](../leads/identify-relay.md)

## Counterexamples and limits

- [Three relays need not name a particular honest sender](../negatives/fixed-relay.md)
- [Four cancellation requests can coexist with five endorsements](../negatives/cancel-overlap.md)

## Submission studies

- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted

## Papers

- [Simple-IT: Practical Low-Latency Signature-Free BFT Consensus](../papers.md#simple-it) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/simple-it.md) (2026)
- [Simple and Fast Signature-Free Blockchain Consensus](../papers.md#signature-free-simplex) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/signature-free-simplex.md) (2026)
- [Practical Byzantine Reliable Broadcast on Partially Connected Networks](../papers.md#bracha-dolev) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bracha-dolev.md) (2021)
- [Error-free Multi-valued Broadcast and Byzantine Agreement with Optimal Communication Complexity](../papers.md#code-core) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/code-core.md) (2011)

## Nearby concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Neutral reports](../concepts/neutral-report.md) · [Causal paths](../concepts/causal-paths.md) · [Totality delay](../concepts/totality-delay.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Evidence from a sender’s choice of message](../concepts/implicit-evidence.md)
