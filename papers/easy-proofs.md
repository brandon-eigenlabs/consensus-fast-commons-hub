---
id: "easy-proofs"
title: "Easy impossibility proofs for distributed consensus problems"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: related, target: concepts/hidden-slot.md }
  - { rel: motivates, target: leads/observer-replay.md }
  - { rel: motivates, target: leads/omitted-peer-evidence.md }
  - { rel: motivates, target: leads/silent-witness.md }
---

# Easy impossibility proofs for distributed consensus problems

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Michael J. Fischer, Nancy A. Lynch, Michael Merritt · 1986 · Distributed Computing 1(1)

[Primary source](https://groups.csail.mit.edu/tds/papers/Lynch/FischerLynchMerritt-dc.pdf#page=3) · [DOI 10.1007/BF01843568](https://doi.org/10.1007/BF01843568) · Source checked 2026-12-15

## Result

The Locality axiom fixes a subsystem’s behavior once its devices, inputs and incoming edge histories are fixed. The Fault axiom lets a faulty device reproduce different outward behaviors toward different neighbors. A six-node covering of a triangle uses these two properties to compare executions.

## Where to check

Locality and Fault axioms on printed p. 28 (PDF p. 3). Theorem 1 and §3.1 on pp. 29–30 (PDF pp. 4–5). The discussion before §4 on p. 32 covers nondeterminism.

## Application to ConsensusFast

For each replay at observer 6, list the inputs to the honest group and the messages crossing into it. For every outgoing edge assigned to a faulty sender, identify the execution supplying that behavior. Check both directions for each participant that changes role.

## Limits of the comparison

The first argument assumes deterministic behavior. In ConsensusFast a finite replay also needs compatible ideal functionality replies, supported random choices and a legal continuation. Local equality of packet counts alone establishes none of these.

## Questions using this paper

- [Which event could let 6 distinguish the two histories?](../leads/observer-replay.md)
- [What evidence replaces the sixth peer’s response?](../leads/omitted-peer-evidence.md)
- [Can a single target finish after two exchanges if two other parties withhold?](../leads/silent-witness.md)

## Concepts

[Indistinguishable histories](../concepts/indistinguishability.md) · [Causal paths](../concepts/causal-paths.md) · [Possible fault sets](../concepts/fault-sets.md) · [Lower bounds](../concepts/lower-bounds.md) · [Network assumptions](../concepts/network-assumptions.md) · [Merging executions](../concepts/execution-merging.md) · [Hidden proposal slot](../concepts/hidden-slot.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
