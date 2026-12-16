---
id: "every-bit"
title: "Every Bit Counts in Consensus"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/singleton-preimage.md }
  - { rel: motivates, target: leads/fragment-origin.md }
---

# Every Bit Counts in Consensus

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Pierre Civit, Seth Gilbert, Rachid Guerraoui, Jovan Komatovic, Matteo Monti, Manuel Vidigueira · 2023 · DISC 2023

[Primary source](https://drops.dagstuhl.de/storage/00lipics/lipics-vol281-disc2023/LIPIcs.DISC.2023.13/LIPIcs.DISC.2023.13.pdf#page=16) · [DOI 10.4230/LIPIcs.DISC.2023.13](https://doi.org/10.4230/LIPIcs.DISC.2023.13) · Source checked 2026-12-15

## Result

DARE-Stark checks proofs that each indexed symbol and the shared hash come from a valid proposal. Theorem 3 uses proof correctness and collision resistance to tie the witnesses for t + 1 distinct indices to one value. The code can then recover that value.

## Where to check

DISC 2023, LIPIcs 281, article 13, pp. 13:1–13:26. See §3 on p. 13:8, §§6.1–6.2, equation (1) and Theorem 3 on p. 13:16, then Algorithm 3 on p. 13:17.

## Application to ConsensusFast

List what connects each received piece to the same valid candidate before invoking a decoder. Separately identify what will cause enough correct holders to send the pieces.

## Limits of the comparison

The construction uses partial synchrony, threshold signatures, collision resistance and STARK proofs. Authenticating a sender in ConsensusFast does not establish the computation attested by a STARK or the receiver’s local validation.

## Questions using this paper

- [How many matching labels force an honest sender to have voted for x?](../leads/fragment-origin.md)

## Concepts

[Information dispersal](../concepts/dispersal.md) · [Erasure coding](../concepts/erasure-coding.md) · [External validity](../concepts/external-validity.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Network assumptions](../concepts/network-assumptions.md) · [A label with one possible source value](../concepts/singleton-preimage.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
