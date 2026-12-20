---
id: "johnson-graph"
title: "Johnson graph"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["erdos-ko-rado", "johnson-cliques"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: guard.md }
  - { rel: related, target: submissions/48487466.md }
  - { rel: related, target: submissions/3cefc635.md }
  - { rel: related, target: concepts/intersecting-families.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: motivates, target: leads/three-groups.md }
  - { rel: motivates, target: leads/replacement-families.md }
  - { rel: related, target: negatives/unbound-origin.md }
---

# Johnson graph

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Each vertex stands for a subset of a fixed size. An edge connects two sets that differ by replacing exactly one element. Among the pairs omitted by groups containing reporter 1, the triangle 05, 06, 56 cannot accept a fourth vertex adjacent to all three.

## Check the assumption

Why does the group missing 05 have exactly two possible companions if 06 and 56 must also be included?

[Which vote prevents two reports from hiding a disagreement?](../guard.md)

## Questions to investigate

- [Can one report help three groups and supply a third origin?](../leads/three-groups.md)
- [When is it worth replacing a triangle with a star?](../leads/replacement-families.md)

## Counterexamples and limits

- [A reusable report alone cannot supply the last genuine origin](../negatives/unbound-origin.md)

## Submission studies

- [48487466 · Let two reporters omit the group number](../submissions/48487466.md) · accepted
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted

## Papers

- [Intersection Theorems for Systems of Finite Sets](../papers.md#erdos-ko-rado) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/erdos-ko-rado.md) (1961)
- [The Clique Structure of Johnson Graphs](../papers.md#johnson-cliques) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/johnson-cliques.md) (2022)

## Nearby concepts

[Intersecting families](../concepts/intersecting-families.md) · [Quorum families](../concepts/quorum-families.md) · [Reusing a group report](../concepts/row-reuse.md) · [Supporting group](../concepts/supporting-group.md)
