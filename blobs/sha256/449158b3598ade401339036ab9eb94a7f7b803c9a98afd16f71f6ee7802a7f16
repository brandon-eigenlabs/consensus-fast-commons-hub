---
id: "dynamic-por"
title: "Dynamic Partial-Order Reduction for Model Checking Software"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/event-independence.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: motivates, target: leads/checkpoint-order.md }
---

# Dynamic Partial-Order Reduction for Model Checking Software

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Cormac Flanagan, Patrice Godefroid · 2005 · ACM POPL 2005

[Primary source](https://patricegodefroid.github.io/public_psfiles/popl2005.pdf#page=3) · [DOI 10.1145/1040305.1040315](https://doi.org/10.1145/1040305.1040315) · Source checked 2026-12-15

## Result

Independent transitions preserve one another’s enabledness. When both are enabled they also reach the same state in either order. The search uses observed dependencies to select earlier points where an alternative order should be explored.

## Where to check

Proceedings, pp. 110–121. Author copy §2.2, Definition 1 on PDF p. 3 and Figure 3 on p. 5. Theorem 1 on p. 6 states the search property.

## Application to ConsensusFast

Swap two available advertisement callbacks and compare the resulting vote, release predicate, pending packets and clocks. A membership test can agree with an ordered test on every sampled history even when a new order would change a later choice.

## Limits of the comparison

Independence depends on which state is modeled. A proof about the set of received advertisements alone cannot justify dropping a schedule when queue order or elapsed work changes the observation. The paper supplies no exploration bound for this protocol.

## Questions using this paper

- [Which orders can the membership test safely forget?](../leads/checkpoint-order.md)

## Concepts

[Independence of events](../concepts/event-independence.md) · [Order of local events](../concepts/event-order.md) · [Lean certificate and replay](../concepts/verification.md) · [Local knowledge](../concepts/local-knowledge.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
