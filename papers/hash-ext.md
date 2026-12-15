---
id: "hash-ext"
title: "Efficient Signature-Free Validated Agreement"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: motivates, target: leads/hint-break-even.md }
  - { rel: motivates, target: leads/collision.md }
---

# Efficient Signature-Free Validated Agreement

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Pierre Civit, Muhammad Ayaz Dzulfikar, Seth Gilbert, Rachid Guerraoui, Jovan Komatovic, Manuel Vidigueira, Igor Zablotchi · 2024 · DISC 2024, LIPIcs 319

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2024.14) · [DOI 10.4230/LIPIcs.DISC.2024.14](https://doi.org/10.4230/LIPIcs.DISC.2024.14) · Source checked 2026-12-15

## Result

HashExt and ErrorFreeExt solve synchronous validated agreement without signatures. They trade a hash assumption against the communication cost of an error-free construction.

## Where to check

Pages 14:2–14:5 of the DISC paper, including the definition of validated agreement and overview of HashExt.

## Application to ConsensusFast

Follow the chain from a compact representation to a recoverable value. Check where the returning process validates the full value and how another participant can recover it.

## Limits of the comparison

These algorithms use synchrony and a predetermined validity predicate. ConsensusFast receives local validation events at different times, with eventual propagation as a liveness premise.

## Questions using this paper

- [Does a shorter row justify a separate hint?](../leads/hint-break-even.md)
- [What does a two-byte rank erase?](../leads/collision.md)

## Concepts

[External validity](../concepts/external-validity.md) · [Wire encoding](../concepts/wire-encoding.md) · [Information dispersal](../concepts/dispersal.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
