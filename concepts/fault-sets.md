---
id: "fault-sets"
title: "Possible fault sets"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["finwhale", "randomized-round-bound", "refined-quorums"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: recovery-sets.md }
  - { rel: related, target: submissions/66b5ac53.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: motivates, target: leads/two-histories.md }
  - { rel: related, target: negatives/recovery-sets.md }
---

# Possible fault sets

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A fault set lists the identities faulty in one admissible history. Two sets can describe alternatives when checking a recovery rule. Their union can contain more faults than the protocol tolerates in any one execution.

## Check the assumption

Can two possible faulty pairs cover all identities shared by two fast sets and one recovery set?

[Six explicit endorsements and a seventh sender](../recovery-sets.md)

## Questions to investigate

- [Can two possible fault sets cover the common witnesses?](../leads/two-histories.md)

## Counterexamples and limits

- [Six explicit voters can leave a four-person overlap](../negatives/recovery-sets.md)

## Submission studies

- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted

## Papers

- [FinWhale: An Optimally Resilient 2 Rounds Terminating DAG Protocol](../papers/finwhale.md) (2026)
- [On the Round Complexity of Randomized Byzantine Agreement](../papers/randomized-round-bound.md) (2019)
- [Refined Quorum Systems](../papers/refined-quorums.md) (2010)

## Nearby concepts

[Quorum families](../concepts/quorum-families.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md)
