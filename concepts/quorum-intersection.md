---
id: "quorum-intersection"
title: "Quorum intersection"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["bracha", "fast-byzantine-consensus", "paired-witness-broadcast", "crusader-rounds", "finite-counter-verification", "revisiting-recovery", "erdos-ko-rado", "byzantine-quorums", "cool", "modular-brb", "bosco", "hydrozoan", "flexible-paxos", "fast-flexible", "flexible-bft", "asymmetric-trust", "masking-load", "disjoint-belief", "probabilistic-quorums", "minicast-rounds", "finwhale", "refined-quorums", "federated-quorums", "quorum-subsumption", "lamport-bounds", "uniform-adopt-commit", "signature-free-simplex", "it-hotstuff", "minimmit", "bolt-dumbo", "threshold-decomposition", "paxos-epr", "verified-stellar", "heterogeneous-paxos", "reconfigurable-quorums", "elastic-quorums", "fast-paxos", "flutter", "aspen", "small-bqs", "frugal", "orcaella", "matching-set", "crusader-extension", "auxiliary-views", "sailfish"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: quorums.md }
  - { rel: related, target: submissions/c1ae53ed.md }
  - { rel: related, target: submissions/fd274d59.md }
  - { rel: related, target: submissions/82c90169.md }
  - { rel: related, target: submissions/8fabf5dd.md }
  - { rel: related, target: submissions/bbb5a798.md }
  - { rel: related, target: submissions/5818a4c9.md }
  - { rel: related, target: submissions/48487466.md }
  - { rel: related, target: submissions/45176d76.md }
  - { rel: related, target: submissions/0b3c1c09.md }
  - { rel: related, target: submissions/69b6e091.md }
  - { rel: related, target: submissions/799d28ca.md }
  - { rel: related, target: submissions/28602efb.md }
  - { rel: related, target: submissions/66b5ac53.md }
  - { rel: related, target: submissions/e585fa7a.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/1e37d9d5.md }
  - { rel: related, target: submissions/dced80e6.md }
  - { rel: related, target: submissions/e9199953.md }
  - { rel: related, target: submissions/4fa05741.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/intersecting-families.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/backup-switch.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: related, target: concepts/recovery-threshold.md }
  - { rel: related, target: concepts/auxiliary-vote.md }
  - { rel: related, target: concepts/conditional-denial.md }
  - { rel: motivates, target: leads/commit-bridge.md }
  - { rel: motivates, target: leads/fast-rbc.md }
  - { rel: motivates, target: leads/sender-mask.md }
  - { rel: motivates, target: leads/provisional-recovery.md }
  - { rel: motivates, target: leads/roster-release.md }
  - { rel: motivates, target: leads/coordinate-binding.md }
  - { rel: motivates, target: leads/triple-view.md }
  - { rel: motivates, target: leads/backup-missing.md }
  - { rel: motivates, target: leads/row-combination.md }
  - { rel: motivates, target: leads/sampling-guard.md }
  - { rel: motivates, target: leads/two-histories.md }
  - { rel: motivates, target: leads/shared-row-budget.md }
  - { rel: motivates, target: leads/skip-handler.md }
  - { rel: motivates, target: leads/retain-first.md }
  - { rel: motivates, target: leads/known-outside.md }
  - { rel: motivates, target: leads/three-groups.md }
  - { rel: motivates, target: leads/exact-ack-group.md }
  - { rel: motivates, target: leads/guarded-reuse.md }
  - { rel: motivates, target: leads/one-more-backer.md }
  - { rel: motivates, target: leads/two-options.md }
  - { rel: related, target: negatives/one-clearance.md }
  - { rel: related, target: negatives/witness-count.md }
  - { rel: related, target: negatives/another-voter.md }
  - { rel: related, target: negatives/late-check.md }
  - { rel: related, target: negatives/inside-primary.md }
  - { rel: related, target: negatives/unbound-origin.md }
  - { rel: related, target: negatives/erased-support.md }
  - { rel: related, target: negatives/early-pledge.md }
  - { rel: related, target: negatives/two-extensions.md }
  - { rel: related, target: negatives/proof-experiments.md }
  - { rel: related, target: negatives/fragments.md }
  - { rel: related, target: negatives/absent-primary.md }
  - { rel: related, target: negatives/recovery-sets.md }
---

# Quorum intersection

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Two sets of five members from a seven-member committee share at least three members. At most two can be faulty. To turn that arithmetic into safety, the protocol must also prove which incompatible messages an honest member cannot send.

## Check the assumption

Identify the shared honest voter. Which exact fact about its report forces a unique value?

[Can a single report stand for two groups?](../quorums.md)

## Questions to investigate

- [Can an early decision survive a partial view?](../leads/commit-bridge.md)
- [Does the broadcast optimism budget transfer?](../leads/fast-rbc.md)
- [Can an incremental sender mask preserve every certificate choice?](../leads/sender-mask.md)
- [Can a revocable preference speed up a binding vote?](../leads/provisional-recovery.md)

[All related entries in the concept index](../concepts.md#quorum-intersection)

## Counterexamples and limits

- [A release for 5 can leave an outstanding reply to 6](../negatives/one-clearance.md)
- [A vote for the backup cannot supply a third supporter of the primary](../negatives/witness-count.md)
- [A positive from a different sender can leave the conflict intact](../negatives/another-voter.md)
- [Checking a deferred voter at the receiver can miss a disagreement at the sender](../negatives/late-check.md)
- [An unresolved symbol and the primary can use up the entire intersection](../negatives/inside-primary.md)

[All related entries in the concept index](../concepts.md#quorum-intersection)

## Submission studies

- [c1ae53ed · Deliver after every participant echoes](../submissions/c1ae53ed.md) · accepted
- [fd274d59 · Lock a candidate before reliable broadcast](../submissions/fd274d59.md) · accepted
- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted
- [8fabf5dd · Find the minimum shared by candidate rows](../submissions/8fabf5dd.md) · accepted
- [bbb5a798 · Keep two honest lists and send shorter rows](../submissions/bbb5a798.md) · accepted

[All related entries in the concept index](../concepts.md#quorum-intersection)

## Papers

- [Asynchronous Byzantine Agreement Protocols](../papers.md#bracha) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bracha.md) (1987)
- [Revisiting Optimal Resilience of Fast Byzantine Consensus](../papers.md#fast-byzantine-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-byzantine-consensus.md) (2021)
- [Optimistic Reliable Broadcast in Three Steps](../papers.md#paired-witness-broadcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paired-witness-broadcast.md) (2026)
- [On the Round Complexity of Asynchronous Crusader Agreement](../papers.md#crusader-rounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/crusader-rounds.md) (2024)
- [Parameterized Verification of Asynchronous Round-Based Distributed Algorithms via Reduction to Finite-Counter Systems](../papers.md#finite-counter-verification) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finite-counter-verification.md) (2026)

[All related entries in the concept index](../concepts.md#quorum-intersection)

## Nearby concepts

[Decision evidence](../concepts/quorum-certificates.md) · [Fallback and locks](../concepts/fallback.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Intersecting families](../concepts/intersecting-families.md) · [Erasure coding](../concepts/erasure-coding.md) · [Quorum families](../concepts/quorum-families.md) · [Sampling risk](../concepts/sampling-risk.md) · [Switching a backup vote](../concepts/backup-switch.md) · [Possible fault sets](../concepts/fault-sets.md) · [Reusing a group report](../concepts/row-reuse.md) · [Relay thresholds](../concepts/relay-threshold.md) · [Excluding a known fault](../concepts/excluded-fault.md) · [Required explicit vote](../concepts/required-vote.md) · [Threshold for recovering a prior decision](../concepts/recovery-threshold.md) · [Auxiliary vote](../concepts/auxiliary-vote.md) · [When a negative reply counts](../concepts/conditional-denial.md)
