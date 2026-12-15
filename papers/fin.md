---
id: "fin"
title: "FIN: Practical Signature-Free Asynchronous Common Subset in Constant Time"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/common-coin.md }
  - { rel: related, target: concepts/fallback.md }
---

# FIN: Practical Signature-Free Asynchronous Common Subset in Constant Time

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Sisi Duan, Xin Wang, Haibin Zhang · 2023 · ACM CCS 2023

[Primary source](https://eprint.iacr.org/2023/154) · [DOI 10.1145/3576915.3616633](https://doi.org/10.1145/3576915.3616633) · Source checked 2026-12-15

## Result

FIN’s multi-valued agreement component starts parallel reliable broadcasts. It selects among the results using an expected constant number of binary agreements that support a later proposal revision.

## Where to check

Introduction, discussion of the multi-valued agreement construction using RBC and reproposable ABA.

## Application to ConsensusFast

Track which late validation events could still enable a better candidate. Separate a revision the algorithm explicitly permits from an irreversible vote used to prove uniqueness.

## Limits of the comparison

The analysis supplies common coins and uses a global validity predicate. ConsensusFast supplies local validation events and requires a protocol to obtain its own shared randomness.

## Concepts

[External validity](../concepts/external-validity.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Common randomness](../concepts/common-coin.md) · [Fallback and locks](../concepts/fallback.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
