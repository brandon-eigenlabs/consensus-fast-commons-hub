---
id: "zyzzyva"
title: "Zyzzyva: Speculative Byzantine Fault Tolerance"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: motivates, target: leads/provisional-recovery.md }
---

# Zyzzyva: Speculative Byzantine Fault Tolerance

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ramakrishna Kotla, Lorenzo Alvisi, Mike Dahlin, Allen Clement, Edmund Wong · 2009 · ACM Transactions on Computer Systems 27(4), article 7

[Primary source](https://www.cs.utexas.edu/~lorenzo/papers/a7-kotla.pdf) · [DOI 10.1145/1658357.1658358](https://doi.org/10.1145/1658357.1658358) · Source checked 2026-12-15

## Result

The proposed client protocol can complete on 3f + 1 matching responses. With 2f + 1 through 3f matches, the client instead sends replicas a certificate and waits for confirmations.

## Where to check

Section 2, Figure 1(a–b) and pages 7:6–7:8. See also the view-change protocol in Section 3.

## Application to ConsensusFast

Separate an early response from permission to act. At f = 2 compare a client seeing seven matches to one seeing five and track the extra dissemination in the latter case.

## Limits of the comparison

Read the proposal alongside the later view-change counterexamples in Revisiting Fast Practical Byzantine Fault Tolerance. The original recovery argument cannot be used as a black box.

## Questions using this paper

- [Can a revocable preference speed up a binding vote?](../leads/provisional-recovery.md)

## Concepts

[Speculative replies](../concepts/speculative-replies.md) · [Optimistic decisions](../concepts/fast-path.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
