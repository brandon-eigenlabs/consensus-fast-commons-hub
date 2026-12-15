---
id: "deterministic-sketch"
title: "Deterministic Document Exchange Protocols, and Almost Optimal Binary Codes for Edit Errors"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/document-exchange.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: motivates, target: leads/row-distance.md }
---

# Deterministic Document Exchange Protocols, and Almost Optimal Binary Codes for Edit Errors

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Kuan Cheng, Zhengzhong Jin, Xin Li, Ke Wu · 2018 · IEEE FOCS 2018, pages 200–211

[Primary source](https://arxiv.org/abs/1804.05776) · [DOI 10.1109/FOCS.2018.00028](https://doi.org/10.1109/FOCS.2018.00028) · Source checked 2026-12-15

## Result

The deterministic one-round protocol uses O(k log²(n/k)) sketch bits and polynomial time for strings promised to be within edit distance k. The work also develops binary codes for insertion and deletion errors.

## Where to check

Preprint, Theorem 1.1 and the coding consequences in Section 1.

## Application to ConsensusFast

Compare a sketch of a whole ordered row to one exact reference per entry. Count the bytes needed to name the row the receiver should start from.

## Limits of the comparison

Even a deterministic decoder needs the distance promise. A malicious participant can send an unrelated row or reveal a different prefix to each observer.

## Questions using this paper

- [Can a small difference between sets still need a large edit sketch?](../leads/row-distance.md)

## Concepts

[Document exchange](../concepts/document-exchange.md) · [Wire encoding](../concepts/wire-encoding.md) · [Erasure coding](../concepts/erasure-coding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
