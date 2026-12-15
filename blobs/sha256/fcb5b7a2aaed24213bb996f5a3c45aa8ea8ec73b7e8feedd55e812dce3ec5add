---
id: "quoracle"
title: "Read-Write Quorum Systems Made Practical"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/quorum-load.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: related, target: concepts/priority-order.md }
  - { rel: motivates, target: leads/replacement-families.md }
  - { rel: motivates, target: leads/guard-order.md }
---

# Read-Write Quorum Systems Made Practical

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Michael Whittaker, Aleksey Charapko, Joseph M. Hellerstein, Heidi Howard, Ion Stoica · 2021 · PaPoC 2021

[Primary source](https://mwhittaker.github.io/publications/quoracle.pdf#page=5) · [DOI 10.1145/3447865.3457962](https://doi.org/10.1145/3447865.3457962) · Source checked 2026-12-15

## Result

Every read quorum intersects every write quorum. A strategy can contact extra nodes so that removing any f of them still leaves a quorum. Quoracle weighs time to collect enough replies against expected contact count and capacity. Two examples with equal capacity at f = 0 have different capacities at f = 1.

## Where to check

§2.1 on p. 2, §§3.4–3.5 on pp. 4–5, especially Figures 6–7. §3.6 and Figure 8 on pp. 5–6.

## Application to ConsensusFast

In e585fa7a the groups open to reporter 5 depend on which sender arrived first. List the admissible groups separately for each arrival order. When 1’s row requires 4’s vote, record whether the receiver already has it and which other groups remain available if 4 is late.

## Limits of the comparison

A node dropping out differs from a Byzantine node telling recipients different things. Quoracle measures network load by expected group size. In ConsensusFast, equal sender counts can carry different byte costs, and the slowest pair can determine the score.

## Questions using this paper

- [When is it worth replacing a triangle with a star?](../leads/replacement-families.md)
- [Which missing participant gets priority?](../leads/guard-order.md)

## Concepts

[Quorum families](../concepts/quorum-families.md) · [Quorum load](../concepts/quorum-load.md) · [Reusing a group report](../concepts/row-reuse.md) · [Order of local events](../concepts/event-order.md) · [Required explicit vote](../concepts/required-vote.md) · [Priority among omissions](../concepts/priority-order.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
