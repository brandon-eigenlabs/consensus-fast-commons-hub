---
id: "recovery-sets"
title: "Six explicit voters can leave a four-person overlap"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["refined-quorums", "randomized-round-bound", "fast-flexible", "relaxed-paxos"]
submissions: []
report-sections: ["derives-from experiments-recovery.md#part-recovery-sets"]
relations:
  - { rel: derives-from, target: experiments-recovery.md }
  - { rel: motivates, target: leads/two-histories.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/hidden-paths.md }
---

# Six explicit voters can leave a four-person overlap

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Two fast sets both omit voter 1. Recovery observes voters 0 through 4. A shared identity outside every union of two possible faulty pairs is required by Property 2 in Refined Quorum Systems.

## Witness

The three sets intersect in {0, 2, 3, 4}. Fault sets {0, 2} and {3, 4} cover the intersection. They belong to different histories. Restoring voter 1 to both fast sets leaves five shared identities and prevents this covering argument.

## Scope

The example tests one triple of identity sets. Theorem 5 assumes particular proposer, acceptor and learner roles and eventual synchrony for termination. A symbolic voter may supply information that a six-person representation discards. The example establishes no universal lower bound for ConsensusFast.

## Check the argument

- [Six explicit endorsements and a seventh sender](../experiments-recovery.md#part-recovery-sets)

## What to try next

[Can two possible fault sets cover the common witnesses?](../leads/two-histories.md)

## Background

- [Refined Quorum Systems](../papers.md#refined-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/refined-quorums.md) (2010)
- [On the Round Complexity of Randomized Byzantine Agreement](../papers.md#randomized-round-bound) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/randomized-round-bound.md) (2019)
- [Fast Flexible Paxos: Relaxing Quorum Intersection for Fast Paxos](../papers.md#fast-flexible) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-flexible.md) (2021)
- [Relaxed Paxos: Quorum Intersection Revisited (Again)](../papers.md#relaxed-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/relaxed-paxos.md) (2022)

## Concepts

[Possible fault sets](../concepts/fault-sets.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Quorum families](../concepts/quorum-families.md) · [Hidden paths](../concepts/hidden-paths.md)
