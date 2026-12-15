---
id: "compile-neq"
title: "Revisiting the Power of Non-Equivocation in Distributed Protocols"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: motivates, target: leads/switch-witness.md }
---

# Revisiting the Power of Non-Equivocation in Distributed Protocols

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Naama Ben-David, Benjamin Y. Chan, Elaine Shi · 2022 · PODC 2022, pages 450–459

[Primary source](https://doi.org/10.1145/3519270.3538427) · [DOI 10.1145/3519270.3538427](https://doi.org/10.1145/3519270.3538427) · Source checked 2026-12-15

## Result

The paper studies compiling asynchronous crash-tolerant protocols into protocols resilient to Byzantine behavior with a non-equivocation primitive. It gives a compiler designed to preserve security and privacy with polynomial overhead.

## Where to check

ACM abstract and DOI metadata. We use the stated goal and overhead, without an independent review of the compiler proof.

## Application to ConsensusFast

Before borrowing a crash-only shortcut, identify which helper proves a participant did not emit contrary messages. A local check preventing a correct participant from voting twice says nothing about a faulty one.

## Limits of the comparison

Authenticated channels and the hash interface alone do not provide the primitive assumed by the compiler. The complexity result does not estimate the latency of an individual fast decision.

## Questions using this paper

- [When can a backup voter acknowledge a different proposal?](../leads/switch-witness.md)

## Concepts

[Non-equivocation](../concepts/non-equivocation.md) · [Network assumptions](../concepts/network-assumptions.md) · [Lean certificate and replay](../concepts/verification.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
