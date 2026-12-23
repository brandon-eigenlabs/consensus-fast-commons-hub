---
id: "vantage"
title: "Vantage: Availability-Graded Broadcast for Signature-Free BFT"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/recipient-upgrade.md }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: motivates, target: leads/late-upgrade.md }
---

# Vantage: Availability-Graded Broadcast for Signature-Free BFT

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Nikita Polyanskii · 2026 · arXiv preprint 2608.16504v2

[Primary source](https://arxiv.org/pdf/2608.16504v2#page=36) · [DOI 10.48550/arXiv.2608.16504](https://doi.org/10.48550/arXiv.2608.16504) · Source checked 2026-12-15

## Result

A mixed READY for a proposal can be refined once to a definite grade for that proposal. The receiver counts the author once. A definite grade arriving first makes a later mixed reply redundant. A mixed reply counted first still matters for a separate recovery test.

## Where to check

Version 2, §5.1, rules R3–R4 on p. 10. See §B.4 on p. 36 for reversed deliveries and Algorithm 3 on p. 39 for the two tallies.

## Application to ConsensusFast

Deliver the ordinary acknowledgment from 3 before the preliminary one at 6, then reverse the order. In each case check which evidence is still needed by recovery after the stronger reply arrives.

## Limits of the comparison

Vantage broadcasts both versions. The common proposal is fixed and the grade concerns its optional suffix. ConsensusFast would need a separate proof of which recipient can use a preliminary reply, what an upgrade establishes and how to proceed without a timer.

## Questions using this paper

- [What survives an acknowledgment delivered out of order?](../leads/late-upgrade.md)

## Concepts

[Who can use an upgraded reply](../concepts/recipient-upgrade.md) · [Tentative acknowledgment](../concepts/tentative-ack.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
