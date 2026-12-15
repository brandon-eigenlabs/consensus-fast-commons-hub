---
id: "modular-brb"
title: "A Modular Approach to Construct Signature-Free BRB Algorithms Under a Message Adversary"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: motivates, target: leads/coded-cost.md }
---

# A Modular Approach to Construct Signature-Free BRB Algorithms Under a Message Adversary

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Timothé Albouy, Davide Frey, Michel Raynal, François Taïani · 2023 · OPODIS 2022, LIPIcs 253

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2022.26) · [DOI 10.4230/LIPIcs.OPODIS.2022.26](https://doi.org/10.4230/LIPIcs.OPODIS.2022.26) · Source checked 2026-12-15

## Result

The authors separate a forwarding threshold from a delivery threshold and specify when a correct process may endorse multiple messages for one identifier. They give distinct conditions for safety and for eventual delivery under bounded omissions.

## Where to check

Algorithm 1 on page 26:7, the four assumptions and Theorem 1 on page 26:8, and the two broadcast constructions in Algorithms 2–3 on pages 26:13–26:14.

## Application to ConsensusFast

Use a lower threshold to trigger a repair request or a relay, then specify separately which evidence authorizes a vote or decision. Check whether each sender can issue more than one endorsement of the same kind.

## Limits of the comparison

The paper permits losses from correct senders and its delivery guarantee depends on the permitted omissions. ConsensusFast requires eventual progress for every honest participant on the contract's fair traces. The paper's inequalities cannot be imported unchanged.

## Questions using this paper

- [When does a coded broadcast reduce the last receiver’s delay?](../leads/coded-cost.md)

## Concepts

[Quorum intersection](../concepts/quorum-intersection.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
