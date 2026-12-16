---
id: "byzantine-quorums"
title: "Byzantine Quorum Systems"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/intersecting-families.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: motivates, target: leads/roster-release.md }
  - { rel: motivates, target: leads/concentration.md }
  - { rel: motivates, target: leads/shared-row-budget.md }
  - { rel: motivates, target: leads/one-more-backer.md }
---

# Byzantine Quorum Systems

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Dahlia Malkhi, Michael Reiter · 1998 · Distributed Computing

[Primary source](https://users.ece.cmu.edu/~reiter/papers/1998/DC.pdf) · [DOI 10.1007/s004460050050](https://doi.org/10.1007/s004460050050) · Source checked 2026-12-15

## Result

A quorum system needs availability in each allowed failure pattern and consistency across the relevant pairs of quorums. Masking faulty replies requires stronger intersection than disseminating information whose correctness can be checked independently.

## Where to check

Definitions 4.1 and 5.1, the threshold examples in Sections 4 and 5 and the existence criteria in Theorems 4.3 and 5.4.

## Application to ConsensusFast

Separate two tests for a compressed report. Would two compatible interpretations have a common honest witness? If that witness is unavailable, can another set of honest participants still complete an ordinary certificate or recover?

## Limits of the comparison

A report on a private authenticated channel is not automatically a statement another receiver can verify. The paper analyzes replicated data and distinguishes two kinds of evidence. Its threshold results alone do not prove agreement or termination for a ConsensusFast protocol.

## Questions using this paper

- [When does sending a flexible report early pay for its extra byte?](../leads/roster-release.md)
- [When does concentrating the short role help?](../leads/concentration.md)
- [Which additional roster can a row safely name?](../leads/shared-row-budget.md)
- [What can a disagreement prove when only two supporters remain?](../leads/one-more-backer.md)

## Concepts

[Quorum intersection](../concepts/quorum-intersection.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Intersecting families](../concepts/intersecting-families.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum families](../concepts/quorum-families.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
