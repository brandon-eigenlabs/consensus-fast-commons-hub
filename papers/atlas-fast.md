---
id: "atlas-fast"
title: "State-Machine Replication for Planet-Scale Systems"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/indirect-certificate.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: motivates, target: leads/one-anchor.md }
---

# State-Machine Replication for Planet-Scale Systems

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Vitor Enes, Carlos Baquero, Tuanir França Rezende, Alexey Gotsman, Matthieu Perrin, Pierre Sutra · 2020 · ACM EuroSys 2020

[Primary source](https://vitorenes.org/publication/enes-atlas/enes-atlas.pdf#page=6) · [DOI 10.1145/3342195.3387543](https://doi.org/10.1145/3342195.3387543) · Source checked 2026-12-24

## Result

Atlas allows the fast replies to differ if every reported command dependency appears in at least f replies. Each reply also includes the coordinator’s initial dependencies. Property 2 recovers the union from any floor(n/2) other members of that fast quorum. Recovery distinguishes an explicit response from the original coordinator from its absence.

## Where to check

Proceedings, pp. 1–15. See Figure 2 and Property 2 in §3.2.5 on PDF p. 6, then §3.2.6 and Algorithm 2 lines 44–52 on p. 7.

## Application to ConsensusFast

Track which fact any surviving overlap must contain. At seven participants the two quorums of five can overlap in just three places. Remove two of those places and ask whether the survivor supplies an explicit positive, a constrained report or only a name.

## Limits of the comparison

Atlas assumes crash failures. With Byzantine behavior a faulty sender may tell two recipients different things. A set union and a count of overlapping names alone cannot identify the value of an acknowledgment.

## Questions using this paper

- [Which acknowledgment needs its exact roster?](../leads/one-anchor.md)

## Concepts

[What an earlier certificate proves](../concepts/indirect-certificate.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
