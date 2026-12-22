---
id: "protocol-refinement"
title: "Protocol refinement"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["paxos-epr", "verified-stellar", "holistic-verification", "quorum-trees", "reconfigurable-quorums", "abstract-bft", "velisarios", "bythos", "ckps", "dumbo-mvba", "sequence", "knowledge-programs", "renaming-violations"]
submissions: []
report-sections: ["related experiments-recovery.md#part-deferred"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/66b5ac53.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/3cefc635.md }
  - { rel: related, target: submissions/4629e43b.md }
  - { rel: related, target: submissions/4c5900eb.md }
  - { rel: related, target: submissions/40fb452a.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/validation-spread.md }
  - { rel: related, target: concepts/value-renaming.md }
  - { rel: related, target: concepts/branch-replay.md }
  - { rel: motivates, target: leads/binding-symbol.md }
  - { rel: motivates, target: leads/local-commit.md }
  - { rel: motivates, target: leads/two-interpretations.md }
  - { rel: motivates, target: leads/middle-branch.md }
  - { rel: related, target: negatives/fixed-map.md }
  - { rel: related, target: negatives/unbound-symbol.md }
---

# Protocol refinement

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Prove that concrete actions implement permitted abstract steps. When one message can serve several purposes, the proof must explain its effect on the abstract state under each interpretation. A property of abstract commitments alone may leave the progress of the concrete handlers open.

## Check the assumption

What permanent abstract fact follows from the receiver’s last acknowledgment?

[When does a vote with no value count?](../experiments-recovery.md#part-deferred)

## Questions to investigate

- [Can a short vote count without the receiver checking the advertised value?](../leads/binding-symbol.md)
- [What can a local commitment establish when the last five acknowledgments arrive?](../leads/local-commit.md)
- [Can two incomplete rosters exclude every rival?](../leads/two-interpretations.md)
- [Can one recovery return be replayed on both sides?](../leads/middle-branch.md)

## Counterexamples and limits

- [Preserving the two rivals at once rules out both useful maps](../negatives/fixed-map.md)
- [A symbol without an advertisement check can support the wrong value](../negatives/unbound-symbol.md)

## Submission studies

- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [4c5900eb · Start fallback after the local vote](../submissions/4c5900eb.md) · accepted

[All related entries in the concept index](../concepts.md#protocol-refinement)

## Papers

- [Paxos Made EPR: Decidable Reasoning about Distributed Protocols](../papers.md#paxos-epr) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paxos-epr.md) (2017)
- [On the Formal Verification of the Stellar Consensus Protocol](../papers.md#verified-stellar) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/verified-stellar.md) (2020)
- [Holistic Verification of Blockchain Consensus](../papers.md#holistic-verification) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/holistic-verification.md) (2022)
- [Quorum Tree Abstractions of Consensus Protocols](../papers.md#quorum-trees) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/quorum-trees.md) (2023)
- [Reconfigurable Heterogeneous Quorum Systems](../papers.md#reconfigurable-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/reconfigurable-quorums.md) (2023)

[All related entries in the concept index](../concepts.md#protocol-refinement)

## Nearby concepts

[Lean certificate and replay](../concepts/verification.md) · [Order of local events](../concepts/event-order.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Binding a vote](../concepts/binding.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Eventual spread of validation](../concepts/validation-spread.md) · [Value renaming](../concepts/value-renaming.md) · [Replaying one return](../concepts/branch-replay.md)
