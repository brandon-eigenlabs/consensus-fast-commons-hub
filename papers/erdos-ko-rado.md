---
id: "erdos-ko-rado"
title: "Intersection Theorems for Systems of Finite Sets"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/intersecting-families.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/johnson-graph.md }
  - { rel: motivates, target: leads/roster-release.md }
  - { rel: motivates, target: leads/family-tag.md }
  - { rel: motivates, target: leads/shared-row-budget.md }
---

# Intersection Theorems for Systems of Finite Sets

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

P. Erdős, Chao Ko, R. Rado · 1961 · The Quarterly Journal of Mathematics

[Primary source](https://www.renyi.hu/~p_erdos/1961-07.pdf) · [DOI 10.1093/qmath/12.1.313](https://doi.org/10.1093/qmath/12.1.313) · Source checked 2026-12-15

## Result

For an intersecting family of distinct r-element sets on m points with m at least 2r, the size is at most the number of r-element sets containing a fixed point. This is the uniform case of their first theorem.

## Where to check

Theorem 1 on page 313 and the sharpness example on page 314, applied with r = 2 and m = 6.

## Application to ConsensusFast

Fix one reporter in a seven-person committee and take the complements of the five-person groups containing it. Requiring three common identities other than the reporter makes those omitted pairs intersect. The bound is five pairs on the remaining six points. Omitting the same person in every pair attains it.

## Limits of the comparison

The combinatorial bound assumes only a condition on sets. A protocol still has to show what the common honest participant actually sent, how a receiver authenticates it and how progress survives a missing sender.

## Questions using this paper

- [When does sending a flexible report early pay for its extra byte?](../leads/roster-release.md)
- [Can the explicit roster itself select a safe family?](../leads/family-tag.md)
- [Which additional roster can a row safely name?](../leads/shared-row-budget.md)

## Concepts

[Intersecting families](../concepts/intersecting-families.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Quorum families](../concepts/quorum-families.md) · [Johnson graph](../concepts/johnson-graph.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
