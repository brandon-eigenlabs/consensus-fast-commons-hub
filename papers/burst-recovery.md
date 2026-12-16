---
id: "burst-recovery"
title: "Zero-Delay Sequential Transmission of Markov Sources Over Burst Erasure Channels"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: motivates, target: leads/usable-vote.md }
---

# Zero-Delay Sequential Transmission of Markov Sources Over Burst Erasure Channels

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Farrokh Etezadi, Ashish Khisti, Mitchell Trott · 2014 · IEEE Transactions on Information Theory 60(8)

[Primary source](https://arxiv.org/pdf/1410.2326v1#page=4) · [DOI 10.1109/TIT.2014.2326661](https://doi.org/10.1109/TIT.2014.2326661) · Source checked 2026-12-15

## Result

A causal encoder sends successive source vectors. The receiver can skip the vectors lost in a burst and the next W vectors. For a stationary first-order discrete Markov source, the bounds on the required rate add a recovery cost to the rate with a known previous state. The bounds coincide at W = 0.

## Where to check

IEEE Transactions on Information Theory 60(8), pp. 4584–4613. In arXiv v1 see §III, Figure 1, equation (4) and §III-A on pp. 2–3. See §IV-A, Theorem 1 and equations (6)–(7) on p. 4.

## Application to ConsensusFast

When a predecessor is unavailable, identify the first later message that must be independently usable. Compare the traffic required for immediate resumption with the cost of permitting some votes to wait for a later explicit recovery.

## Limits of the comparison

The lossless criterion allows a probability of reconstruction error tending to zero with increasing vector length. The model assumes an initial shared frame and a bounded erasure burst. Arbitrary reordering and Byzantine behavior require separate reasoning.

## Questions using this paper

- [Which sender benefits from the shortest representation?](../leads/usable-vote.md)

## Concepts

[Blocked decoding](../concepts/blocked-decoding.md) · [Lower bounds](../concepts/lower-bounds.md) · [Causal paths](../concepts/causal-paths.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Network assumptions](../concepts/network-assumptions.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
