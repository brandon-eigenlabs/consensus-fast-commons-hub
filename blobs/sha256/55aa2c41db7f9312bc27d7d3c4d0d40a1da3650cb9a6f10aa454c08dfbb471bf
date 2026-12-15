---
id: "revisiting-recovery"
title: "Revisiting Fast Practical Byzantine Fault Tolerance"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: motivates, target: leads/provisional-recovery.md }
  - { rel: motivates, target: leads/roster-release.md }
  - { rel: motivates, target: leads/backup-missing.md }
---

# Revisiting Fast Practical Byzantine Fault Tolerance

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ittai Abraham, Guy Gueta, Dahlia Malkhi, Lorenzo Alvisi, Rama Kotla, Jean-Philippe Martin · 2017 · arXiv preprint 1712.01367

[Primary source](https://arxiv.org/abs/1712.01367) · [DOI 10.48550/arXiv.1712.01367](https://doi.org/10.48550/arXiv.1712.01367) · Source checked 2026-12-15

## Result

Four replicas suffice to exhibit two distinct failures during leader changes. Zyzzyva can choose a log incompatible with a prior decision. A progress certificate in a parameterized FaB protocol can leave no value eligible for the next proposal.

## Where to check

Sections 2.3 and 2.4 give the Zyzzyva schedules. Section 3.3 gives the PFaB example.

## Application to ConsensusFast

For each faster vote, write down the weakest report that a different receiver may ever see. Check whether it leaves two possible decisions. Also test a report with one preference and a conflicting certificate to see whether recovery stalls.

## Limits of the comparison

The examples concern particular versions of replicated-log protocols with view changes. They illustrate ways to test a one-shot protocol. They do not establish a failure in a ConsensusFast submission.

## Questions using this paper

- [Can a revocable preference speed up a binding vote?](../leads/provisional-recovery.md)
- [When does sending a flexible report early pay for its extra byte?](../leads/roster-release.md)
- [Can a reply exclude a rival without hearing the last voter?](../leads/backup-missing.md)

## Concepts

[Fallback and locks](../concepts/fallback.md) · [Optimistic decisions](../concepts/fast-path.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Quorum families](../concepts/quorum-families.md) · [Speculative replies](../concepts/speculative-replies.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
