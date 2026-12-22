---
id: "verification"
title: "Lean certificate and replay"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["revisiting-binary-consensus", "round-rigid-verification", "connected-consensus", "finite-counter-verification", "supported-broadcast", "suredistrib", "hydrozoan", "relaxed-paxos", "compile-neq", "threshold-decomposition", "paxos-epr", "verified-stellar", "holistic-verification", "quorum-trees", "velisarios", "bythos", "asphalion", "knowledge-programs", "renaming-violations", "dynamic-por"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: model.md }
  - { rel: related, target: submissions/20d24458.md }
  - { rel: related, target: submissions/663430bd.md }
  - { rel: related, target: submissions/6dcbb17a.md }
  - { rel: related, target: submissions/66b5ac53.md }
  - { rel: related, target: submissions/430e5d7e.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/value-renaming.md }
  - { rel: related, target: concepts/event-independence.md }
  - { rel: motivates, target: leads/quiet-check.md }
  - { rel: motivates, target: leads/sender-mask.md }
  - { rel: motivates, target: leads/pending-nomination.md }
  - { rel: motivates, target: leads/family-tag.md }
  - { rel: motivates, target: leads/frozen-cut.md }
  - { rel: motivates, target: leads/checkpoint-order.md }
  - { rel: related, target: negatives/prefix-guard.md }
  - { rel: related, target: negatives/proof-experiments.md }
---

# Lean certificate and replay

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

The verifier checks the required declarations, replays definitions and proofs, checks the certified protocol’s identity and audits the executable interface. The profile then measures a separate set of executions. Passing the first step alone gives no score.

## Check the assumption

Which claim is checked in Lean and which still depends on the execution model?

[From a certificate to a latency score](../model.md)

## Questions to investigate

- [Can a local event release an already eligible row?](../leads/quiet-check.md)
- [Can an incremental sender mask preserve every certificate choice?](../leads/sender-mask.md)
- [Would retaining an unresolved nomination save a full vote?](../leads/pending-nomination.md)
- [Can the explicit roster itself select a safe family?](../leads/family-tag.md)

[All related entries in the concept index](../concepts.md#verification)

## Counterexamples and limits

- [An extra checkpoint can spoil the literal pattern](../negatives/prefix-guard.md)
- [Three votes and two rows can count the same sender twice](../negatives/proof-experiments.md)

## Submission studies

- [20d24458 · Advertise a validated alternative during startup](../submissions/20d24458.md) · failed
- [663430bd · Use a repeat as a timing sample without counting another vote](../submissions/663430bd.md) · rejected
- [6dcbb17a · Prove the four-case scan and combine it with whole-value ranking](../submissions/6dcbb17a.md) · accepted
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [430e5d7e · A shorter broadcast header reached the proof gate](../submissions/430e5d7e.md) · failed

## Papers

- [Brief Announcement: Revisiting Signature-Free Asynchronous Byzantine Consensus](../papers.md#revisiting-binary-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/revisiting-binary-consensus.md) (2021)
- [Verification of Randomized Consensus Algorithms Under Round-Rigid Adversaries](../papers.md#round-rigid-verification) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/round-rigid-verification.md) (2019)
- [Multi-Valued Connected Consensus: A New Perspective on Crusader Agreement and Adopt-Commit](../papers.md#connected-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/connected-consensus.md) (2024)
- [Parameterized Verification of Asynchronous Round-Based Distributed Algorithms via Reduction to Finite-Counter Systems](../papers.md#finite-counter-verification) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finite-counter-verification.md) (2026)
- [Asynchronous Byzantine Lattice Agreement with Logarithmic Response Time and Optimal Resilience](../papers.md#supported-broadcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/supported-broadcast.md) (2026)

[All related entries in the concept index](../concepts.md#verification)

## Nearby concepts

[Probabilistic liveness](../concepts/probabilistic-liveness.md) · [External validity](../concepts/external-validity.md) · [Sampling risk](../concepts/sampling-risk.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Value renaming](../concepts/value-renaming.md) · [Independence of events](../concepts/event-independence.md)
