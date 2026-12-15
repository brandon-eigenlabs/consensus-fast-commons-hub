---
id: "flexible-bft"
title: "Flexible Byzantine Fault Tolerance"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: motivates, target: leads/family-tag.md }
---

# Flexible Byzantine Fault Tolerance

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Dahlia Malkhi, Kartik Nayak, Ling Ren · 2019 · ACM CCS 2019, pages 1041–1053

[Primary source](https://malkhi.com/files/Flex-BFT-CCS19.pdf) · [DOI 10.1145/3319535.3354225](https://doi.org/10.1145/3319535.3354225) · Source checked 2026-12-15

## Result

The protocol separates what replicas require to lock or unlock from the evidence learners demand for uniqueness and commitment. Safety within one view and across views use different pairs of quorums.

## Where to check

Section 4.1 reviews quorum use in PBFT. Section 4.2 derives the distinct locking, unlocking, uniqueness and commitment requirements.

## Application to ConsensusFast

Make a table for direct votes, group reports, acknowledgements and recovery. In each cell identify the identity that would have to violate a previously proved obligation to sustain a conflict.

## Limits of the comparison

The paper permits different learner assumptions and separates Byzantine and alive-but-corrupt replicas. ConsensusFast gives every honest node the same fault budget. It also lacks transferable signatures and a synchrony guarantee.

## Questions using this paper

- [Can the explicit roster itself select a safe family?](../leads/family-tag.md)

## Concepts

[Quorum families](../concepts/quorum-families.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Quorum intersection](../concepts/quorum-intersection.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
