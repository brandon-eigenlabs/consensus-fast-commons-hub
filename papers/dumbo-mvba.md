---
id: "dumbo-mvba"
title: "Dumbo-MVBA: Optimal Multi-Valued Validated Asynchronous Byzantine Agreement, Revisited"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/validation-spread.md }
  - { rel: motivates, target: leads/wait-for-validation.md }
---

# Dumbo-MVBA: Optimal Multi-Valued Validated Asynchronous Byzantine Agreement, Revisited

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Yuan Lu, Zhenliang Lu, Qiang Tang, Guiling Wang · 2020 · ACM PODC 2020

[Primary source](https://opencryptology.org/2020/842/versions/20260428T172000Z.pdf#page=22) · [DOI 10.1145/3382734.3405707](https://doi.org/10.1145/3382734.3405707) · Source checked 2026-12-15

## Result

The parties elect a dispersal instance and run binary agreement on whether to recover it. Even after they reconstruct a common value, Algorithm 4 checks the external predicate before returning. A lock can support reconstruction without guaranteeing an acceptable value.

## Where to check

PODC 2020, pp. 129–138. In the linked full version see Definition 1 on PDF p. 8, the recovery guarantee on p. 14, Algorithm 4 lines 5–12 on p. 22 and Lemma 9 on p. 24.

## Application to ConsensusFast

For a fast path that fixes a group or a reference before learning the value, separate reconstruction from permission to return. Identify one honest proposal or validation that triggers eventual validation by all honest parties. A node still needs its own validation at return time.

## Limits of the comparison

The algorithm uses a common predicate and allows negligible failure. A failed local test here may mean that a validation event is delayed. Skipping to another candidate on that evidence could split honest parties after one has already returned.

## Questions using this paper

- [When can a party safely wait for validation of a recovered value?](../leads/wait-for-validation.md)

## Concepts

[External validity](../concepts/external-validity.md) · [Information dispersal](../concepts/dispersal.md) · [Adopting a preference](../concepts/adoption.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Eventual spread of validation](../concepts/validation-spread.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
