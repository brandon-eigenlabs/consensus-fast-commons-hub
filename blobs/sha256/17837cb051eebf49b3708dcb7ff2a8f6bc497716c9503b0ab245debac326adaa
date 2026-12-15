---
id: "signature-free-simplex"
title: "Simple and Fast Signature-Free Blockchain Consensus"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: motivates, target: leads/cancel-relay.md }
---

# Simple and Fast Signature-Free Blockchain Consensus

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Giuliano Losa, Xuechao Wang, Zhuolun Xiang, Qianyu Yu · 2026 · arXiv preprint 2609.32985v1

[Primary source](https://arxiv.org/pdf/2609.32985v1#page=13) · [DOI 10.48550/arXiv.2609.32985](https://doi.org/10.48550/arXiv.2609.32985) · Source checked 2026-12-15

## Result

In the asynchronous view agreement protocol for n ≥ 3f + 1, a correct party may announce multiple candidates but cannot announce a commitment and a different candidate, including the disable signal. If any correct party commits x, no correct party can prepare a different value or disable that instance. When all correct parties request disabling, every correct party eventually either prepares a value or disables.

## Where to check

Version 1, §4.1, Figures 3–5 and Table 1, PDF pp. 12–14. Appendix C, Theorem C.1 and Lemmas C.5–C.8, pp. 31–34.

## Application to ConsensusFast

Try distinguishing a request to leave the fast path from proof that the path has been disabled. Which previously sent acknowledgment must block the first request, and which evidence can still make a receiver prepare a value?

## Limits of the comparison

The clearing guarantee allows preparation instead of disabling. The surrounding chain protocol assumes eventual synchrony. Its two-delay good case uses a different construction requiring n ≥ 5f + 1, which excludes seven participants with two faults.

## Questions using this paper

- [Which request must precede the first honest cancellation relay?](../leads/cancel-relay.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Fallback and locks](../concepts/fallback.md) · [Binding a vote](../concepts/binding.md) · [Adopting a preference](../concepts/adoption.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Relay thresholds](../concepts/relay-threshold.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
