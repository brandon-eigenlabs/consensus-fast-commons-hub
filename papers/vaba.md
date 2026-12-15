---
id: "vaba"
title: "Asymptotically Optimal Validated Asynchronous Byzantine Agreement"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/leader-election.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: motivates, target: leads/wait-for-validation.md }
---

# Asymptotically Optimal Validated Asynchronous Byzantine Agreement

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ittai Abraham, Dahlia Malkhi, Alexander Spiegelman · 2019 · ACM PODC 2019

[Primary source](https://malkhi.com/files/VABA-PODC2019.pdf) · [DOI 10.1145/3293611.3331612](https://doi.org/10.1145/3293611.3331612) · Source checked 2026-12-15

## Result

In an authenticated model, the protocol tolerates fewer than one third adaptive faults with expected quadratic word communication and constant expected running time. Participants advance proposals concurrently before electing a leader.

## Where to check

Theorem 1, Definition 2 and the discussion of leader election in the introduction.

## Application to ConsensusFast

Identify the information a later leader must preserve if some earlier proposal is already eligible to decide. This gives a test for changes to lock transitions.

## Limits of the comparison

Threshold signatures allow a short proof to travel between parties. A forwarded ConsensusFast packet establishes only the identity of its immediate sender.

## Questions using this paper

- [When can a party safely wait for validation of a recovered value?](../leads/wait-for-validation.md)

## Concepts

[External validity](../concepts/external-validity.md) · [Leader election](../concepts/leader-election.md) · [Decision evidence](../concepts/quorum-certificates.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
