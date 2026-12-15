---
id: "abel"
title: "ABEL: Perfect Asynchronous Byzantine Extension from List-Decoding"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: motivates, target: leads/pending-nomination.md }
---

# ABEL: Perfect Asynchronous Byzantine Extension from List-Decoding

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ittai Abraham, Gilad Asharov · 2025 · DISC 2025, LIPIcs 356

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2025.1) · [DOI 10.4230/LIPIcs.DISC.2025.1](https://doi.org/10.4230/LIPIcs.DISC.2025.1) · Source checked 2026-12-15

## Result

ABEL uses list decoding and a detection signal to extend one binary asynchronous agreement instance to long inputs. The authors obtain perfect security at f < n/3 with O(nL + n² log n) additional bits for L-bit inputs. A participant can receive both a detection signal and an output from the intermediate protocol.

## Where to check

Theorem 1.1, Definition 3.1 and Protocol 3.1, especially its choice of the binary input. Section 5 gives the perfectly secure construction.

## Application to ConsensusFast

Treat an ambiguous compact message as a set of possible values. A receiver can initiate repair as soon as ambiguity matters while a separate path gathers evidence that identifies one full value. Exercise both orders of those events.

## Limits of the comparison

The multivalued problem here uses weak validity. The reduction can output an empty result and assumes a binary agreement instance. Both outcomes still need a mapping to the benchmark’s one locally validated return.

## Questions using this paper

- [Would retaining an unresolved nomination save a full vote?](../leads/pending-nomination.md)

## Concepts

[Information dispersal](../concepts/dispersal.md) · [External validity](../concepts/external-validity.md) · [Fallback and locks](../concepts/fallback.md) · [Wire encoding](../concepts/wire-encoding.md) · [Erasure coding](../concepts/erasure-coding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
