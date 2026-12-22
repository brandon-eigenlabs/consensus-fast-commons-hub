---
id: "fault-sets"
title: "Possible fault sets"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["finwhale", "randomized-round-bound", "refined-quorums", "quorum-subsumption", "silence", "null-messages", "threshold-decomposition", "heterogeneous-paxos", "easy-proofs", "mergeable-executions", "orcaella", "sensor-ambiguity", "byzantine-functions", "adaptive-isolation"]
submissions: []
report-sections: ["related experiments-recovery.md#part-recovery-sets"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/66b5ac53.md }
  - { rel: related, target: submissions/d1ba083c.md }
  - { rel: related, target: submissions/9c417458.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/hidden-paths.md }
  - { rel: related, target: concepts/message-adversary.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: related, target: concepts/recovery-threshold.md }
  - { rel: related, target: concepts/robust-decoding.md }
  - { rel: motivates, target: leads/two-histories.md }
  - { rel: motivates, target: leads/shared-row-budget.md }
  - { rel: motivates, target: leads/missing-chain.md }
  - { rel: motivates, target: leads/known-outside.md }
  - { rel: motivates, target: leads/observer-replay.md }
  - { rel: motivates, target: leads/third-symbol.md }
  - { rel: related, target: negatives/inside-primary.md }
  - { rel: related, target: negatives/two-extensions.md }
  - { rel: related, target: negatives/recovery-sets.md }
---

# Possible fault sets

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A fault set lists the identities faulty in one admissible history. Two sets can describe alternatives when checking a recovery rule. Their union can contain more faults than the protocol tolerates in any one execution.

## Check the assumption

Can two possible faulty pairs cover all identities shared by two fast sets and one recovery set?

[Six explicit endorsements and a seventh sender](../experiments-recovery.md#part-recovery-sets)

## Questions to investigate

- [Can two possible fault sets cover the common witnesses?](../leads/two-histories.md)
- [Which additional roster can a row safely name?](../leads/shared-row-budget.md)
- [Can the missing reply hide a chain of earlier endorsements?](../leads/missing-chain.md)
- [What if the deferred voter heard another primary advertisement?](../leads/known-outside.md)

[All related entries in the concept index](../concepts.md#fault-sets)

## Counterexamples and limits

- [An unresolved symbol and the primary can use up the entire intersection](../negatives/inside-primary.md)
- [Two safe-looking extensions fail together](../negatives/two-extensions.md)
- [Six explicit voters can leave a four-person overlap](../negatives/recovery-sets.md)

## Submission studies

- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [d1ba083c · Separate timing regimes with the same public aggregate](../submissions/d1ba083c.md) · accepted
- [9c417458 · Extend earlier voting to several missing inputs](../submissions/9c417458.md) · accepted

## Papers

- [FinWhale: An Optimally Resilient 2 Rounds Terminating DAG Protocol](../papers.md#finwhale) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finwhale.md) (2026)
- [On the Round Complexity of Randomized Byzantine Agreement](../papers.md#randomized-round-bound) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/randomized-round-bound.md) (2019)
- [Refined Quorum Systems](../papers.md#refined-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/refined-quorums.md) (2010)
- [Quorum Subsumption for Heterogeneous Quorum Systems](../papers.md#quorum-subsumption) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/quorum-subsumption.md) (2023)
- [Silence](../papers.md#silence) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/silence.md) (2020)

[All related entries in the concept index](../concepts.md#fault-sets)

## Nearby concepts

[Quorum families](../concepts/quorum-families.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Reusing a group report](../concepts/row-reuse.md) · [Hidden paths](../concepts/hidden-paths.md) · [Message adversaries](../concepts/message-adversary.md) · [Excluding a known fault](../concepts/excluded-fault.md) · [Merging executions](../concepts/execution-merging.md) · [Threshold for recovering a prior decision](../concepts/recovery-threshold.md) · [Decoding with conflicting senders](../concepts/robust-decoding.md)
