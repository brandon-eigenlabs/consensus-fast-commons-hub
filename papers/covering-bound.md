---
id: "covering-bound"
title: "Asymptotically Optimal Covering Designs"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/covering-design.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: motivates, target: leads/final-code.md }
---

# Asymptotically Optimal Covering Designs

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Daniel M. Gordon, Oren Patashnik, Greg Kuperberg, Joel H. Spencer · 1996 · Journal of Combinatorial Theory, Series A 75(2), 270–280

[Primary source](https://arxiv.org/abs/math/9511224) · [DOI 10.1006/jcta.1996.0077](https://doi.org/10.1006/jcta.1996.0077) · Source checked 2026-12-15

## Result

Cover all subsets of size t in a universe of size v using larger blocks of size k. Counting the t-subsets per block gives a lower bound. The paper constructs coverings asymptotically meeting that bound with fixed k and t as v increases.

## Where to check

Preprint abstract and p. 1. Theorem 1 gives the stronger recursive inequality attributed to Schönheim.

## Application to ConsensusFast

Let each possible hint transcript mark a block of values its final codes can recover. Cover every candidate set of size t. Divide the total number of such sets by the maximum number covered by one transcript.

## Limits of the comparison

A counting bound alone supplies no efficient dictionary, incremental hint schedule or proof for arbitrary Byzantine messages. The finite arithmetic in this edition uses only the lower bound.

## Questions using this paper

- [When can one byte bind a vote?](../leads/final-code.md)

## Concepts

[Covering design](../concepts/covering-design.md) · [Lower bounds](../concepts/lower-bounds.md) · [Wire encoding](../concepts/wire-encoding.md) · [Hint streams](../concepts/hint-streaming.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
