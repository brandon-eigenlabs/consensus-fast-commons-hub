---
id: "reed-solomon"
title: "Polynomial Codes Over Certain Finite Fields"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: motivates, target: leads/coordinate-binding.md }
  - { rel: motivates, target: leads/fragment-agreement.md }
---

# Polynomial Codes Over Certain Finite Fields

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

I. S. Reed, G. Solomon · 1960 · Journal of the Society for Industrial and Applied Mathematics

[Primary source](https://sites.math.rutgers.edu/~zeilberg/akherim/ReedS1960.pdf) · [DOI 10.1137/0108018](https://doi.org/10.1137/0108018) · Source checked 2026-12-15

## Result

Encode coefficients as evaluations of a polynomial at distinct field elements. A set of correct evaluations as large as the coefficient vector determines the vector. The argument uses the nonzero determinant of the corresponding Vandermonde matrix.

## Where to check

Construction of code E on pages 300–301, especially equation (1) and the linear independence argument on page 301.

## Application to ConsensusFast

For two coefficients, two distinct correct coordinates suffice. If two receivers can compare only one shared coordinate, two different lines can still pass their respective local checks. Count independently bound coordinates across the views.

## Limits of the comparison

A decoder needs conditions on the number and location of errors or erasures. Decodability from one received vector does not ensure that receivers with different vectors decode the same message.

## Questions using this paper

- [How many correct coordinates must two receivers share?](../leads/coordinate-binding.md)
- [When do two matching fragments rule out a common dissenting vote?](../leads/fragment-agreement.md)

## Concepts

[Erasure coding](../concepts/erasure-coding.md) · [Information dispersal](../concepts/dispersal.md) · [Wire encoding](../concepts/wire-encoding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
