---
id: "banyan"
title: "Banyan: Fast Rotating Leader BFT"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/rank-ordering.md }
  - { rel: related, target: concepts/leader-election.md }
  - { rel: related, target: concepts/rank-conditioning.md }
  - { rel: motivates, target: leads/omitted-peer-evidence.md }
  - { rel: motivates, target: leads/recover-six-from-five.md }
---

# Banyan: Fast Rotating Leader BFT

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Yann Vonlanthen, Jakub Sliwinski, Massimo Albarello, Roger Wattenhofer · 2024 · Middleware 2024

[Primary source](https://tik-old.ee.ethz.ch/file/2630cf3a7b5f0eafb2d7f4b36c3cb0e7/banyan.pdf#page=7) · [DOI 10.1145/3652892.3700788](https://doi.org/10.1145/3652892.3700788) · Source checked 2026-12-15

## Result

The rank-zero proposer includes its own fast vote. Fast finalization requires n−p votes. When progress continues without fast finalization, the protocol uses evidence from fast votes to establish which blocks remain eligible. The stated replica requirement is n ≥ 3f + 2p − 1 for 1 ≤ p ≤ f.

## Where to check

Parameters on PDF p. 2. Definitions 7.6–7.7 and Additions 2–4 on PDF p. 7. Algorithms 1–2, lines 28, 38–40, 56 and 63 on PDF pp. 8–9. Theorem 8.6 on PDF p. 10.

## Application to ConsensusFast

For n = 7, f = 2 and p = 1, the threshold is six votes including the proposer’s vote. This is a concrete way a proposer can reach a threshold with five peer votes. Trace what a lagging replica can verify about the rank-zero proposal and about competing votes before reusing that count.

## Limits of the comparison

Banyan uses a shared beacon, signed blocks, transferable evidence and partial synchrony. Its rank is assigned to a proposer. The priority model ranks proposals partly hidden among private validations. Six votes in Banyan do not establish that the same reply can be omitted in a signature-free replay.

## Questions using this paper

- [What evidence replaces the sixth peer’s response?](../leads/omitted-peer-evidence.md)
- [Can five reports preserve a decision made from six votes?](../leads/recover-six-from-five.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Proposal ranking](../concepts/rank-ordering.md) · [Leader election](../concepts/leader-election.md) · [Conditioning on the competing rank](../concepts/rank-conditioning.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
