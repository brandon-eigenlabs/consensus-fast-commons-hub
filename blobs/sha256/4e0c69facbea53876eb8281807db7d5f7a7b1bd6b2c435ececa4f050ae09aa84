---
id: "simple-it"
title: "Simple-IT: Practical Low-Latency Signature-Free BFT Consensus"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/totality-delay.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: motivates, target: leads/cancel-relay.md }
---

# Simple-IT: Practical Low-Latency Signature-Free BFT Consensus

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Qianyu Yu, Juan Villacis, Giuliano Losa, Zhuolun Xiang, Xuechao Wang · 2026 · arXiv preprint 2606.14404v2

[Primary source](https://arxiv.org/pdf/2606.14404v2#page=10) · [DOI 10.48550/arXiv.2606.14404](https://doi.org/10.48550/arXiv.2606.14404) · Source checked 2026-12-15

## Result

A correct party cannot vote to commit a round and raise its timeout flag. Confirmation of the flag implies at least n − 2f correct parties raised it, which excludes a commitment from n − f voters. A party can help relay a flag without having raised it. Once a correct party confirms the flag, confirmation spreads within two message delays after the later of that event and network stabilization.

## Where to check

Version 2, Lemma 1, PDF pp. 8–10. Figure 4 on p. 10, Lemmas 9–10, Lemma 12 and Corollary 3 on pp. 11–12. See also Definition 3 on p. 4.

## Application to ConsensusFast

Separate a sender’s own irreversible refusal from its later relay of other refusals. Try making a relay count as an original refusal and look for a commit voter that is also entitled to relay.

## Limits of the comparison

Confirmation uses an additional notification protocol. The three-delay optimistic bound with the faster broadcast requires timely delivery from the start, correct leaders through the measured round and at most one Byzantine participant when n = 7 and f = 2.

## Questions using this paper

- [Which request must precede the first honest cancellation relay?](../leads/cancel-relay.md)

## Concepts

[Neutral reports](../concepts/neutral-report.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Totality delay](../concepts/totality-delay.md) · [Optimistic decisions](../concepts/fast-path.md) · [Network assumptions](../concepts/network-assumptions.md) · [Relay thresholds](../concepts/relay-threshold.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
