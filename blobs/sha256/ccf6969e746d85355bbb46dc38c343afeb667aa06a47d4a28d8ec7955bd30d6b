---
id: "network-agnostic-validity"
title: "Validity in Network-Agnostic Byzantine Agreement"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: motivates, target: leads/two-waves.md }
---

# Validity in Network-Agnostic Byzantine Agreement

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Andrei Constantinescu, Marc Dufay, Diana Ghinea, Roger Wattenhofer · 2025 · DISC 2025, LIPIcs 356

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2025.24) · [DOI 10.4230/LIPIcs.DISC.2025.24](https://doi.org/10.4230/LIPIcs.DISC.2025.24) · Source checked 2026-12-15

## Result

The similarity condition asks for a computable decision that remains admissible over every configuration similar to a given input configuration. Combining this condition with the relevant resilience tests characterizes the nontrivial validity properties solvable in their network-agnostic model.

## Where to check

Definition 12, Lemma 13 and Theorem 14 on page 24:15. Appendix C gives the necessity proof.

## Application to ConsensusFast

For a proposed shortcut, hold a few participants’ initial views fixed and vary all remaining inputs. Check whether the intersection of allowed outputs still contains a candidate. Local validation supplies a useful obstruction even without unanimity validity.

## Limits of the comparison

The paper relates output sets to honest input configurations and considers both synchronous and asynchronous fault budgets. In ConsensusFast, validation events can arrive later and only the asynchronous contract is required.

## Questions using this paper

- [How much of a two-wave decision is fixed by three initial histories?](../leads/two-waves.md)

## Concepts

[External validity](../concepts/external-validity.md) · [Lower bounds](../concepts/lower-bounds.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Indistinguishable histories](../concepts/indistinguishability.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
