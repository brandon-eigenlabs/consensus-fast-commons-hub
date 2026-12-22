---
id: "network-assumptions"
title: "Network assumptions"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["lifeline", "strong-efficiency", "near-stopping", "dynamic-brb", "weak-strong", "compile-neq", "black-marlin", "silence", "simple-it", "heterogeneous-paxos", "reconfigurable-quorums", "byz-generals", "easy-proofs", "fast-smr", "sequence", "limited-exchange", "statistical-equality", "matching-set", "every-bit", "rohc-order", "burst-recovery", "adaptive-isolation"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: wave-assumptions.md }
  - { rel: related, target: submissions/1bc7fde5.md }
  - { rel: related, target: submissions/214b77e5.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/message-adversary.md }
  - { rel: related, target: concepts/nullification.md }
  - { rel: related, target: concepts/delayed-correction.md }
  - { rel: motivates, target: leads/useful-traffic.md }
  - { rel: motivates, target: leads/missing-voter.md }
  - { rel: related, target: negatives/delayed-vote.md }
---

# Network assumptions

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Delivery guarantees specify what a protocol can rely on. A measured 50 ms propagation delay determines a simulated cost. It gives an asynchronous node no proof that a message cannot still arrive.

## Check the assumption

If the next packet can be postponed for an arbitrary finite prefix, which proof steps still hold?

[Model checks for the two-wave and three-wave arguments](../wave-assumptions.md)

## Questions to investigate

- [Which contested votes are worth delaying?](../leads/useful-traffic.md)
- [When can a report of silence help cancel a value?](../leads/missing-voter.md)

## Counterexamples and limits

- [Reports of silence do not make the missing voter an objector](../negatives/delayed-vote.md)

## Submission studies

- [1bc7fde5 · Update three completion estimates as each message arrives](../submissions/1bc7fde5.md) · rejected
- [214b77e5 · Vote and row thresholds ask different questions](../submissions/214b77e5.md) · rejected

## Papers

- [Lifeline: Optimal Validated Byzantine Agreement Under Minimal Synchrony](../papers.md#lifeline) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/lifeline.md) (2026)
- [Strong Efficiency Lower Bounds for Byzantine Agreement](../papers.md#strong-efficiency) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/strong-efficiency.md) (2026)
- [Near-Optimal Early Stopping with Optimal Communication](../papers.md#near-stopping) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/near-stopping.md) (2026)
- [Dynamic Probabilistic Reliable Broadcast](../papers.md#dynamic-brb) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/dynamic-brb.md) (2025)
- [On the Subject of Non-Equivocation: Defining Non-Equivocation in Synchronous Agreement Systems](../papers.md#weak-strong) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/weak-strong.md) (2020)

[All related entries in the concept index](../concepts.md#network-assumptions)

## Nearby concepts

[Order of local events](../concepts/event-order.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Lower bounds](../concepts/lower-bounds.md) · [Timing margin](../concepts/timing-margin.md) · [Non-equivocation](../concepts/non-equivocation.md) · [Silence and null messages](../concepts/silence.md) · [Message adversaries](../concepts/message-adversary.md) · [Nullification](../concepts/nullification.md) · [Delayed correction](../concepts/delayed-correction.md)
