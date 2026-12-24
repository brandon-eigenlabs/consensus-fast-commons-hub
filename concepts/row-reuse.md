---
id: "row-reuse"
title: "Reusing a group report"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["federated-quorums", "quorum-subsumption", "johnson-cliques", "quoracle"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: strict.md }
  - { rel: related, target: submissions/48487466.md }
  - { rel: related, target: submissions/0b3c1c09.md }
  - { rel: related, target: submissions/66b5ac53.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/e585fa7a.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/3cefc635.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: submissions/08c24da9.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/intersecting-families.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: related, target: concepts/johnson-graph.md }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: related, target: concepts/quorum-choice.md }
  - { rel: motivates, target: leads/shared-row-budget.md }
  - { rel: motivates, target: leads/two-receivers.md }
  - { rel: motivates, target: leads/three-groups.md }
  - { rel: motivates, target: leads/exact-ack-group.md }
  - { rel: motivates, target: leads/guarded-reuse.md }
  - { rel: motivates, target: leads/replacement-families.md }
  - { rel: motivates, target: leads/ordered-local-voters.md }
  - { rel: motivates, target: leads/two-interpretations.md }
  - { rel: related, target: negatives/fixed-map.md }
  - { rel: related, target: negatives/independent-voters.md }
  - { rel: related, target: negatives/another-voter.md }
  - { rel: related, target: negatives/late-check.md }
  - { rel: related, target: negatives/unbound-origin.md }
  - { rel: related, target: negatives/local-refusal.md }
  - { rel: related, target: negatives/two-extensions.md }
---

# Reusing a group report

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A participant can authorize one report to fill its own position on several five-person rosters. Check two candidate rosters at a time. After accounting for faulty participants, is anyone in their intersection still required to have named a value?

## Check the assumption

In a pair of different groups, how many common honest senders can avoid fixing a value?

[When can two rosters use the same row?](../strict.md)

## Questions to investigate

- [Which additional roster can a row safely name?](../leads/shared-row-budget.md)
- [Can a mixed vote set justify a permanent refusal?](../leads/two-receivers.md)
- [Can one report help three groups and supply a third origin?](../leads/three-groups.md)
- [What does requiring the same five senders rule out?](../leads/exact-ack-group.md)

[All related entries in the concept index](../concepts.md#row-reuse)

## Counterexamples and limits

- [Preserving the two rivals at once rules out both useful maps](../negatives/fixed-map.md)
- [Two local voters cannot act independently](../negatives/independent-voters.md)
- [A positive from a different sender can leave the conflict intact](../negatives/another-voter.md)
- [Checking a deferred voter at the receiver can miss a disagreement at the sender](../negatives/late-check.md)
- [A reusable report alone cannot supply the last genuine origin](../negatives/unbound-origin.md)

[All related entries in the concept index](../concepts.md#row-reuse)

## Submission studies

- [48487466 · Let two reporters omit the group number](../submissions/48487466.md) · accepted
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted
- [e585fa7a · Give 5 and 6 separate domains for a compact report](../submissions/e585fa7a.md) · rejected

[All related entries in the concept index](../concepts.md#row-reuse)

## Papers

- [Federated Byzantine Quorum Systems](../papers.md#federated-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/federated-quorums.md) (2019)
- [Quorum Subsumption for Heterogeneous Quorum Systems](../papers.md#quorum-subsumption) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/quorum-subsumption.md) (2023)
- [The Clique Structure of Johnson Graphs](../papers.md#johnson-cliques) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/johnson-cliques.md) (2022)
- [Read-Write Quorum Systems Made Practical](../papers.md#quoracle) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/quoracle.md) (2021)

## Nearby concepts

[Quorum families](../concepts/quorum-families.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Intersecting families](../concepts/intersecting-families.md) · [Possible fault sets](../concepts/fault-sets.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Supporting group](../concepts/supporting-group.md) · [Johnson graph](../concepts/johnson-graph.md) · [Required explicit vote](../concepts/required-vote.md) · [Designated local voter](../concepts/designated-voter.md) · [Choosing among valid quorums](../concepts/quorum-choice.md)
