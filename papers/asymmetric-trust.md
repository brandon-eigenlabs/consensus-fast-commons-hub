---
id: "asymmetric-trust"
title: "Asymmetric distributed trust"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/intersecting-families.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: motivates, target: leads/family-tag.md }
---

# Asymmetric distributed trust

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Orestis Alpos, Christian Cachin, Björn Tackmann, Luca Zanolini · 2024 · Distributed Computing 37, pages 247–277

[Primary source](https://arxiv.org/pdf/1906.09314) · [DOI 10.1007/s00446-024-00469-1](https://doi.org/10.1007/s00446-024-00469-1) · Source checked 2026-12-15

## Result

Each process may have its own sets of possible failures. Availability is a local requirement. Consistency compares quorums across processes against failures both regard as possible. A kernel meets every quorum in the specified family.

## Where to check

Author manuscript, Section 4, Definitions 3–5. The published record includes four authors.

## Application to ConsensusFast

When two receivers assign different meanings to the same row, quantify over both interpretations before deleting the reporter. Separately ask if a single possible fault set can block every member of that family.

## Limits of the comparison

ConsensusFast fixes the same fault model for everyone. The receiver's choice of a roster changes its available evidence. It cannot change who might be faulty. A family used only to speed up an optional report may lack independent availability.

## Questions using this paper

- [Can the explicit roster itself select a safe family?](../leads/family-tag.md)

## Concepts

[Quorum families](../concepts/quorum-families.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Intersecting families](../concepts/intersecting-families.md) · [Fallback and locks](../concepts/fallback.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
