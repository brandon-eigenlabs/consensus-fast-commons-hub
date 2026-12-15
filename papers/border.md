---
id: "border"
title: "Implementation of Reduced Form Auctions: A Geometric Approach"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/rank-ordering.md }
  - { rel: related, target: concepts/hidden-slot.md }
  - { rel: related, target: concepts/selector-bound.md }
  - { rel: motivates, target: leads/diverse-predictions.md }
---

# Implementation of Reduced Form Auctions: A Geometric Approach

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Kim C. Border · 1991 · Econometrica 59(4)

[Primary source](https://kylewoodward.com/blog-data/pdfs/references/border-econometrica-journal-of-the-econometric-society-1991A.pdf#page=4) · [DOI 10.2307/2938181](https://doi.org/10.2307/2938181) · Source checked 2026-12-15

## Result

One indivisible item can go to a bidder whose type belongs to a set A only when at least one bidder lies in A. With independent identical types and symmetric selection this gives a bound on the conditional winning probability integrated over A. Border proves that the family of such inequalities also suffices.

## Where to check

§2 on p. 1176. Propositions 3.1–3.2 on p. 1178 (PDF p. 4). Lemma 5.1 and equations (5.4)–(5.5) on pp. 1179–1180 (PDF pp. 5–6).

## Application to ConsensusFast

A shuffled list with one hidden proposal and 25 private alternatives supplies 26 possible slots. Treat a single permitted prediction as the item. Average over a random relabeling to handle a rule that favors early slots. For an interval or measurable set of length a, the integral of the hit probability is at most [1−(1−a)²⁶]/26.

## Limits of the comparison

The model needs the same-leader replay argument to justify at most one prediction for each fixed private list. The auction result supplies neither that argument nor the independence of private lists across peers. These assumptions enter at separate steps.

## Questions using this paper

- [Can different priority orders cover more possible winners?](../leads/diverse-predictions.md)

## Concepts

[Side information](../concepts/side-information.md) · [Sampling risk](../concepts/sampling-risk.md) · [Lower bounds](../concepts/lower-bounds.md) · [Proposal ranking](../concepts/rank-ordering.md) · [Hidden proposal slot](../concepts/hidden-slot.md) · [Selection probability bound](../concepts/selector-bound.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
