---
id: "quorum-families"
title: "Quorum families"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["revisiting-recovery", "thelma", "erdos-ko-rado", "byzantine-quorums", "fab-paxos", "flexible-paxos", "fast-flexible", "relaxed-paxos", "flexible-bft", "asymmetric-trust", "quorum-load", "masking-load", "dynamic-brb", "refined-quorums", "federated-quorums", "quorum-subsumption", "verified-stellar", "heterogeneous-paxos", "reconfigurable-quorums", "fast-paxos", "johnson-cliques", "quoracle", "small-bqs", "adaptive-bqs"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: rosters.md }
  - { rel: related, target: submissions/48487466.md }
  - { rel: related, target: submissions/a9f60be6.md }
  - { rel: related, target: submissions/69b6e091.md }
  - { rel: related, target: submissions/d22f3555.md }
  - { rel: related, target: submissions/28602efb.md }
  - { rel: related, target: submissions/66b5ac53.md }
  - { rel: related, target: submissions/3f2d46fd.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/e585fa7a.md }
  - { rel: related, target: submissions/65002f8b.md }
  - { rel: related, target: submissions/9ea4970a.md }
  - { rel: related, target: submissions/cc2db5e9.md }
  - { rel: related, target: submissions/f30463b5.md }
  - { rel: related, target: submissions/c000ed94.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/intersecting-families.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-load.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: related, target: concepts/johnson-graph.md }
  - { rel: related, target: concepts/priority-order.md }
  - { rel: related, target: concepts/quorum-choice.md }
  - { rel: motivates, target: leads/family-tag.md }
  - { rel: motivates, target: leads/triple-view.md }
  - { rel: motivates, target: leads/concentration.md }
  - { rel: motivates, target: leads/two-histories.md }
  - { rel: motivates, target: leads/two-early-rows.md }
  - { rel: motivates, target: leads/shared-row-budget.md }
  - { rel: motivates, target: leads/three-groups.md }
  - { rel: motivates, target: leads/replacement-families.md }
  - { rel: related, target: negatives/unbound-origin.md }
  - { rel: related, target: negatives/two-extensions.md }
  - { rel: related, target: negatives/recovery-sets.md }
---

# Quorum families

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A family specifies which sets of participants may supply evidence for a particular action. Compare the sets that could certify conflicting actions. Then ask whether every admissible failure leaves a complete usable set, or whether another path can take over.

## Check the assumption

When a short report is reused, which second roster can count it without losing the overlap witness?

[How many groups can use the same report?](../rosters.md)

## Questions to investigate

- [Can the explicit roster itself select a safe family?](../leads/family-tag.md)
- [Does recovery actually need the same honest witness?](../leads/triple-view.md)
- [When does concentrating the short role help?](../leads/concentration.md)
- [Can two possible fault sets cover the common witnesses?](../leads/two-histories.md)

[All related entries in the concept index](../concepts.md#quorum-families)

## Counterexamples and limits

- [A reusable report alone cannot supply the last genuine origin](../negatives/unbound-origin.md)
- [Two safe-looking extensions fail together](../negatives/two-extensions.md)
- [Six explicit voters can leave a four-person overlap](../negatives/recovery-sets.md)

## Submission studies

- [48487466 · Let two reporters omit the group number](../submissions/48487466.md) · accepted
- [a9f60be6 · Spend one byte to recover an explicit roster](../submissions/a9f60be6.md) · accepted
- [69b6e091 · Cover five groups with one common omission](../submissions/69b6e091.md) · rejected
- [d22f3555 · Use a smaller family alongside six-person certificates](../submissions/d22f3555.md) · rejected
- [28602efb · Calm · Name the group before learning its value](../submissions/28602efb.md) · accepted

[All related entries in the concept index](../concepts.md#quorum-families)

## Papers

- [Revisiting Fast Practical Byzantine Fault Tolerance](../papers.md#revisiting-recovery) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/revisiting-recovery.md) (2017)
- [Revisiting Fast Practical Byzantine Fault Tolerance: Thelma, Velma, and Zelma](../papers.md#thelma) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/thelma.md) (2018)
- [Intersection Theorems for Systems of Finite Sets](../papers.md#erdos-ko-rado) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/erdos-ko-rado.md) (1961)
- [Byzantine Quorum Systems](../papers.md#byzantine-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/byzantine-quorums.md) (1998)
- [Fast Byzantine Consensus](../papers.md#fab-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fab-paxos.md) (2006)

[All related entries in the concept index](../concepts.md#quorum-families)

## Nearby concepts

[Quorum intersection](../concepts/quorum-intersection.md) · [Intersecting families](../concepts/intersecting-families.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum load](../concepts/quorum-load.md) · [Possible fault sets](../concepts/fault-sets.md) · [Reusing a group report](../concepts/row-reuse.md) · [Supporting group](../concepts/supporting-group.md) · [Johnson graph](../concepts/johnson-graph.md) · [Priority among omissions](../concepts/priority-order.md) · [Choosing among valid quorums](../concepts/quorum-choice.md)
