---
id: "opt-rbc"
title: "Optimistic, Signature-Free Reliable Broadcast and Its Applications"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/secret-sharing.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: motivates, target: leads/fast-rbc.md }
  - { rel: motivates, target: leads/delivery-gap.md }
---

# Optimistic, Signature-Free Reliable Broadcast and Its Applications

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Nibesh Shrestha, Qianyu Yu, Aniket Kate, Giuliano Losa, Kartik Nayak, Xuechao Wang · 2025 · ACM CCS 2025

[Primary source](https://arxiv.org/abs/2505.02761) · [DOI 10.1145/3719027.3765220](https://doi.org/10.1145/3719027.3765220) · Source checked 2026-12-15

## Result

With seven parties and a fault budget of two, an honest broadcaster and five honest-behaving peers suffice for two-step delivery. The protocol keeps reliable broadcast correct under the full budget. The paper also studies optimistic dispersal and secret sharing.

## Where to check

Theorems 1–2 and Definitions 3–6 of the linked version.

## Application to ConsensusFast

Write the extra participation condition for each shortcut next to its unconditional safety invariant. Try withholding just one required response and check that the slower branch can take over.

## Limits of the comparison

The two-step promise is conditional on behavior. A general honest-broadcaster guarantee with two arbitrary faulty peers has different bounds, and one broadcast still leaves multi-valued selection open.

## Questions using this paper

- [Does the broadcast optimism budget transfer?](../leads/fast-rbc.md)
- [Which participant actually sets the time of the last return?](../leads/delivery-gap.md)

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Optimistic decisions](../concepts/fast-path.md) · [Lower bounds](../concepts/lower-bounds.md) · [Asynchronous secret sharing](../concepts/secret-sharing.md) · [Information dispersal](../concepts/dispersal.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
