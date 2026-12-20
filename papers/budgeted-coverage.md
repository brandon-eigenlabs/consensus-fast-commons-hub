---
id: "budgeted-coverage"
title: "The Budgeted Maximum Coverage Problem"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/coverage-by-deadline.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/covering-design.md }
  - { rel: motivates, target: leads/ninth-position.md }
---

# The Budgeted Maximum Coverage Problem

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Samir Khuller, Anna Moss, Joseph (Seffi) Naor · 1999 · Information Processing Letters 70(1)

[Primary source](https://thibaut.horel.org/submodularity/papers/khuller1999.pdf#page=3) · [DOI 10.1016/S0020-0190(99)00031-9](https://doi.org/10.1016/S0020-0190%2899%2900031-9) · Source checked 2026-12-15

## Result

The objective is the weight of the union of covered elements within a cost budget. With unequal costs, choosing by newly covered weight per cost can leave too little budget for a much more valuable single set. Algorithm 1 also considers that set alone.

## Where to check

Journal pp. 39–45. The linked manuscript has its own pp. 1–8. Read §1 on p. 1 and §2 on p. 3, especially the two-element example immediately before Algorithm 1. The enumeration in §3 begins on p. 5.

## Application to ConsensusFast

An element can be a receiver, candidate position and deadline together. Count it once when some batch makes the value usable by then. A last batch that covers every position can still miss an earlier deadline for position 17.

## Limits of the comparison

A fixed set of covered demands is an assumption. Adding one hint can delay an earlier packet, change an acknowledgment or alter which value gets selected. Recompute those cases under both schedules before applying any coverage guarantee.

## Questions using this paper

- [When does keeping position 17 early justify deferring position 9?](../leads/ninth-position.md)

## Concepts

[Coverage by a deadline](../concepts/coverage-by-deadline.md) · [Hint streams](../concepts/hint-streaming.md) · [Progress estimation](../concepts/progress-estimation.md) · [Covering design](../concepts/covering-design.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
