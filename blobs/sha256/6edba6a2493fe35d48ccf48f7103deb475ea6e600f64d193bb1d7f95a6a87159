---
id: "johnson-cliques"
title: "The Clique Structure of Johnson Graphs"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/intersecting-families.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: related, target: concepts/johnson-graph.md }
  - { rel: motivates, target: leads/guarded-reuse.md }
  - { rel: motivates, target: leads/replacement-families.md }
  - { rel: motivates, target: leads/guard-order.md }
  - { rel: motivates, target: leads/ordered-local-voters.md }
---

# The Clique Structure of Johnson Graphs

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Pavel Shuldiner, R. Wayne Oldford · 2022 · arXiv preprint 2208.12710v1

[Primary source](https://arxiv.org/pdf/2208.12710v1#page=3) · [DOI 10.48550/arXiv.2208.12710](https://doi.org/10.48550/arXiv.2208.12710) · Source checked 2026-12-15

## Result

On six points, each maximal family of distinct pairwise intersecting pairs consists either of all five pairs through one point or of the three sides of a triangle. Three or more pairwise adjacent vertices of a Johnson graph determine a unique maximal clique.

## Where to check

Lemma 2.2 and Corollary 2.3 on pp. 3–4. Theorem 3.4 on pp. 7–9 and Corollary 4.3 on p. 11.

## Application to ConsensusFast

Hold reporter 1 fixed and label a group by the two other senders it omits. Sharing four senders means the two labels intersect. Triangle (3cefc635) uses 05, 06 and 56. These pairs share no single omission, yet no fourth group containing 1 can join them while retaining all three overlaps.

## Limits of the comparison

This classifies the groups for one reporter. Two reporters can each pass this test and together leave every honest common position free of a value. Agreement then depends on which combinations of reports a receiver accepts.

## Questions using this paper

- [Can a vote rule out a second shared report?](../leads/guarded-reuse.md)
- [When is it worth replacing a triangle with a star?](../leads/replacement-families.md)
- [Which missing participant gets priority?](../leads/guard-order.md)
- [Which earlier voters must a second local voter retain?](../leads/ordered-local-voters.md)

## Concepts

[Intersecting families](../concepts/intersecting-families.md) · [Quorum families](../concepts/quorum-families.md) · [Reusing a group report](../concepts/row-reuse.md) · [Supporting group](../concepts/supporting-group.md) · [Johnson graph](../concepts/johnson-graph.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
