---
id: "instantaneous-coding"
title: "Zero-Delay and Causal Single-User and Multi-User Lossy Source Coding with Decoder Side Information"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: motivates, target: leads/usable-vote.md }
---

# Zero-Delay and Causal Single-User and Multi-User Lossy Source Coding with Decoder Side Information

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Yonatan Kaspi, Neri Merhav · 2014 · IEEE Transactions on Information Theory 60(11)

[Primary source](https://arxiv.org/pdf/1301.0079v1#page=18) · [DOI 10.1109/TIT.2014.2358238](https://doi.org/10.1109/TIT.2014.2358238) · Source checked 2026-12-15

## Result

In the single-user model, the zero-delay rate at a given average distortion is the lower convex envelope of the scalar coding costs. Codes must avoid a prefix ambiguity for inputs compatible with the same decoder observation. In the lossless example, four representations average 1.4 bits while the minimum three-color scheme averages 1.6.

## Where to check

IEEE Transactions on Information Theory 60(11), pp. 6931–6942. Use arXiv v1, §2 and Figure 1 on pp. 5–6, §3 and Theorem 1 on pp. 8–9, then §3.4.1 and equation (25) on p. 18.

## Application to ConsensusFast

For each possible decoder state, list the votes that could yield the same observation. An absent hint can make more pairs confusable. Specify whether a field boundary is already visible before using a result about a stream of bits.

## Limits of the comparison

The theorem treats a memoryless source with a known distribution and instantaneous parsing. The example compares expected lengths. A framed empty payload can be distinguished from a nonempty one, and asynchronous safety must cover every allowed order.

## Questions using this paper

- [Which sender benefits from the shortest representation?](../leads/usable-vote.md)

## Concepts

[Side information](../concepts/side-information.md) · [Confusability](../concepts/confusability.md) · [Wire encoding](../concepts/wire-encoding.md) · [Blocked decoding](../concepts/blocked-decoding.md) · [Lower bounds](../concepts/lower-bounds.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
