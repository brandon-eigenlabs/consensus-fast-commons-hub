---
id: "lower-bounds"
title: "Lower bounds"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["flp", "abraham-ren-xiang", "validity-of-consensus", "fast-byzantine-consensus", "opt-rbc", "paired-witness-broadcast", "crusader-rounds", "dgv-best-case", "fab-paxos", "authenticated-good-case", "network-agnostic-validity", "hydrangea", "masking-load", "eventual-knowledge", "cost-deciding", "mbrb-steps", "strong-efficiency", "weak-strong", "promise-equality", "covering-bound", "finite-lossless", "pullcast", "randomized-round-bound", "refined-quorums", "lamport-bounds", "oblivious-adversaries", "byz-generals", "easy-proofs", "mergeable-executions", "two-step-bounds", "border", "rank-majorization", "fast-smr", "orcaella", "instantaneous-coding", "burst-recovery", "adaptive-isolation"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: wave-assumptions.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/early-stopping.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/covering-design.md }
  - { rel: related, target: concepts/selector-bound.md }
  - { rel: motivates, target: leads/broadcast-transfer.md }
  - { rel: motivates, target: leads/fast-rbc.md }
  - { rel: motivates, target: leads/two-waves.md }
  - { rel: motivates, target: leads/final-code.md }
  - { rel: related, target: negatives/two-waves.md }
  - { rel: related, target: negatives/binding.md }
---

# Lower bounds

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Before applying a bound, write down the task, synchrony, channel and fault assumptions, the success event and where the clock starts. Good-case broadcast latency, a logical termination horizon and weighted worst simulated commit latency have different quantifiers.

## Check the assumption

Which assumption about the available messages would a faster protocol have to break?

[Model checks for the two-wave and three-wave arguments](../wave-assumptions.md)

## Questions to investigate

- [When can an optimistic broadcast result help?](../leads/broadcast-transfer.md)
- [Does the broadcast optimism budget transfer?](../leads/fast-rbc.md)
- [How much of a two-wave decision is fixed by three initial histories?](../leads/two-waves.md)
- [When can one byte bind a vote?](../leads/final-code.md)

## Counterexamples and limits

- [A fixed active five cannot always finish in two replayable waves](../negatives/two-waves.md)
- [One final byte cannot identify every fresh value](../negatives/binding.md)

## Papers

- [Impossibility of Distributed Consensus with One Faulty Process](../papers.md#flp) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/flp.md) (1985)
- [Good-Case and Bad-Case Latency of Unauthenticated Byzantine Broadcast: A Complete Categorization](../papers.md#abraham-ren-xiang) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/abraham-ren-xiang.md) (2022)
- [On the Validity of Consensus](../papers.md#validity-of-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/validity-of-consensus.md) (2023)
- [Revisiting Optimal Resilience of Fast Byzantine Consensus](../papers.md#fast-byzantine-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-byzantine-consensus.md) (2021)
- [Optimistic, Signature-Free Reliable Broadcast and Its Applications](../papers.md#opt-rbc) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/opt-rbc.md) (2025)

[All related entries in the concept index](../concepts.md#lower-bounds)

## Nearby concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Early deciding and early stopping](../concepts/early-stopping.md) · [Network assumptions](../concepts/network-assumptions.md) · [Covering design](../concepts/covering-design.md) · [Selection probability bound](../concepts/selector-bound.md)
