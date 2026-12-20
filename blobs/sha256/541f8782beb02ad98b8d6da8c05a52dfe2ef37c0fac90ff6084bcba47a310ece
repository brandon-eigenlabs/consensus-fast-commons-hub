---
id: "two-extensions"
title: "Two safe-looking extensions fail together"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["federated-quorums", "quorum-subsumption", "byzantine-quorums", "erdos-ko-rado"]
submissions: []
report-sections: ["derives-from COMMONS.md#file-strict.json"]
relations:
  - { rel: derives-from, target: strict.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/shared-row-budget.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/intersecting-families.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/row-reuse.md }
---

# Two safe-looking extensions fail together

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Accepting each new use of a report in isolation is insufficient when two different senders gain permission to use the same alternative group.

## Witness

Suppose either 1 or 4 may extend a report for 01234 to 01246. Each extension separately survives the check for regular supports. Enabling both permits faulty 0 and 2 to name different values on the two sides. Honest 1 and 4 supply the common reports. Voters 3 and 6 can then support different results.

## Scope

This is a counterexample for the comparison of supports. The regular rule in the exercise permits neither extension. Turning a static witness into an execution would also require a schedule, valid inputs, honest reporting choices and final decision evidence.

## Check the argument

- [When can two rosters use the same row?](../strict.md)
- [Supporting data · strict.json](../COMMONS.md#file-strict.json)

## What to try next

[Which additional roster can a row safely name?](../leads/shared-row-budget.md)

## Background

- [Federated Byzantine Quorum Systems](../papers.md#federated-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/federated-quorums.md) (2019)
- [Quorum Subsumption for Heterogeneous Quorum Systems](../papers.md#quorum-subsumption) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/quorum-subsumption.md) (2023)
- [Byzantine Quorum Systems](../papers.md#byzantine-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/byzantine-quorums.md) (1998)
- [Intersection Theorems for Systems of Finite Sets](../papers.md#erdos-ko-rado) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/erdos-ko-rado.md) (1961)

## Concepts

[Quorum families](../concepts/quorum-families.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Intersecting families](../concepts/intersecting-families.md) · [Equivocation](../concepts/equivocation.md) · [Possible fault sets](../concepts/fault-sets.md) · [Reusing a group report](../concepts/row-reuse.md)
