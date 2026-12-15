---
id: "optimal-exchange"
title: "Optimal Document Exchange and New Codes for Insertions and Deletions"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/document-exchange.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: motivates, target: leads/row-distance.md }
---

# Optimal Document Exchange and New Codes for Insertions and Deletions

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Bernhard Haeupler · 2019 · IEEE FOCS 2019, pages 334–347

[Primary source](https://arxiv.org/abs/1804.03604) · [DOI 10.1109/FOCS.2019.00029](https://doi.org/10.1109/FOCS.2019.00029) · Source checked 2026-12-15

## Result

For two strings within edit distance k, a randomized summary of order k log(n/k) bits supports high-probability recovery under the independence hypothesis. A deterministic construction uses order k log²(n/k) bits.

## Where to check

Preprint, Theorems II.1 and II.2, including the restriction on the second string in II.1.

## Application to ConsensusFast

Give each receiver a canonical byte order for an input list. Measure edit distance after a missing entry and after one rank change. Compare against transmitting the changed entries directly.

## Limits of the comparison

Independence of the second string from the sketch randomness can be a strong assumption. A receiver with a distant list also falls outside the recovery guarantee. Safety needs an exact check when using a reconstructed value.

## Questions using this paper

- [Can a small difference between sets still need a large edit sketch?](../leads/row-distance.md)

## Concepts

[Document exchange](../concepts/document-exchange.md) · [Side information](../concepts/side-information.md) · [Wire encoding](../concepts/wire-encoding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
