---
id: "fragments"
title: "One common coordinate cannot bind a line"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["reed-solomon", "cool", "graded-dispersal", "ociorcool", "ocioracool"]
submissions: []
relations:
  - { rel: derives-from, target: fragments.md }
  - { rel: motivates, target: leads/coordinate-binding.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/external-validity.md }
---

# One common coordinate cannot bind a line

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Suppose each sender authenticates one coordinate. A receiver accepts any value with five matching coordinates and performs no further consistency check.

## Witness

Work modulo 11. The lines 3 + t and 1 + 2t both give 5 at t = 2. Voters 0 and 1 equivocate. Honest voter 2 sends the same coordinate to both receivers. Reports from 0, 1, 2, 3 and 4 now fit the first line while those from 0, 1, 2, 5 and 6 fit the second.

## Scope

Each receiver can reconstruct a value. Uniqueness across receivers requires extra evidence. A whole-value commitment, another shared genuine coordinate or a consistency exchange can change this test. No disagreement claim follows for the certified protocol.

## Check the argument

- [What one shared voter can prove about a coded value](../fragments.md)

## What to try next

[How many correct coordinates must two receivers share?](../leads/coordinate-binding.md)

## Background

- [Polynomial Codes Over Certain Finite Fields](../papers/reed-solomon.md) (1960)
- [Optimal Error-Free Multi-Valued Byzantine Agreement](../papers/cool.md) (2021)
- [Simple Is COOL: Graded Dispersal and Its Applications for Byzantine Fault Tolerance](../papers/graded-dispersal.md) (2025)
- [OciorCOOL: Faster Byzantine Agreement and Reliable Broadcast](../papers/ociorcool.md) (2024)
- [COOL Is Optimal in Error-Free Asynchronous Byzantine Agreement](../papers/ocioracool.md) (2025)

## Concepts

[Erasure coding](../concepts/erasure-coding.md) · [Information dispersal](../concepts/dispersal.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [External validity](../concepts/external-validity.md)
