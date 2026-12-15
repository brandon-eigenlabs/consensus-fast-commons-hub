---
id: "verified-stellar"
title: "On the Formal Verification of the Stellar Consensus Protocol"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: motivates, target: leads/binding-symbol.md }
---

# On the Formal Verification of the Stellar Consensus Protocol

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Giuliano Losa, Mike Dodds · 2020 · 2nd Workshop on Formal Methods for Blockchains (FMBC 2020)

[Primary source](https://drops.dagstuhl.de/storage/01oasics/oasics-vol084-fmbc2020/OASIcs.FMBC.2020.9/OASIcs.FMBC.2020.9.pdf#page=7) · [DOI 10.4230/OASIcs.FMBC.2020.9](https://doi.org/10.4230/OASIcs.FMBC.2020.9) · Source checked 2026-12-15

## Result

The proof uses Ivy to check protocol properties and Isabelle/HOL to establish the quorum facts required by the model. The cascade argument gives a way to extend a set already containing an appropriate quorum by finding another intact participant whose slices it blocks.

## Where to check

FMBC 2020, §2.2–3 and the cascade discussion on PDF pp. 4–5, Figures 1 and 2 on pp. 7–8. See the discussion of the hand-checked interface on p. 7.

## Application to ConsensusFast

Compare every abstract quorum premise against its concrete Lean supplier. In particular, check whether the premise assigns a fact to the same sender who originated it and whether the exact terminal disclosure is guaranteed to arrive.

## Limits of the comparison

The correspondence between the two formalizations was checked manually. The protocol’s intact sets and its use of eventual synchrony have no automatic translation to seven fixed participants under asynchronous fairness.

## Questions using this paper

- [Can a short vote count without the receiver checking the advertised value?](../leads/binding-symbol.md)

## Concepts

[Lean certificate and replay](../concepts/verification.md) · [Quorum families](../concepts/quorum-families.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Protocol refinement](../concepts/protocol-refinement.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
