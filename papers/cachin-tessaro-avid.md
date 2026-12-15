---
id: "cachin-tessaro-avid"
title: "Asynchronous Verifiable Information Dispersal"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: motivates, target: leads/hint-break-even.md }
---

# Asynchronous Verifiable Information Dispersal

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Christian Cachin, Stefano Tessaro · 2005 · IEEE SRDS 2005

[Primary source](https://homes.cs.washington.edu/~tessaro/papers/dds.pdf) · [DOI 10.1109/RELDIS.2005.9](https://doi.org/10.1109/RELDIS.2005.9) · Source checked 2026-12-15

## Result

Combining erasure coding with verifiable dispersal lets clients retrieve consistent data even in the presence of faulty servers and clients. An application reduces the communication needed to broadcast large values.

## Where to check

Author manuscript, abstract and overview on pages 1–2.

## Application to ConsensusFast

Before sending a reference in place of a proposal, specify which parties can supply sufficient data for reconstruction and when a recipient can verify the reconstructed value.

## Limits of the comparison

Fragment metadata and retrieval steps can cost more than a short proposal. Any proposed saving needs a measurement at the benchmark’s 64-byte input size.

## Questions using this paper

- [Does a shorter row justify a separate hint?](../leads/hint-break-even.md)

## Concepts

[Information dispersal](../concepts/dispersal.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Hint streams](../concepts/hint-streaming.md) · [Erasure coding](../concepts/erasure-coding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
