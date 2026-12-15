---
id: "holistic-verification"
title: "Holistic Verification of Blockchain Consensus"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: motivates, target: leads/local-commit.md }
---

# Holistic Verification of Blockchain Consensus

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Nathalie Bertrand, Vincent Gramoli, Igor Konnov, Marijana Lazić, Pierre Tholoniat, Josef Widder · 2022 · 36th International Symposium on Distributed Computing (DISC 2022)

[Primary source](https://drops.dagstuhl.de/storage/00lipics/lipics-vol246-disc2022/LIPIcs.DISC.2022.10/LIPIcs.DISC.2022.10.pdf#page=14) · [DOI 10.4230/LIPIcs.DISC.2022.10](https://doi.org/10.4230/LIPIcs.DISC.2022.10) · Source checked 2026-12-15

## Result

The Red Belly analysis separates an inner broadcast from an outer decision procedure. Threshold automata encode the two components. The termination argument combines properties checked by the model checker and a fairness assumption about the broadcast.

## Where to check

DISC 2022, Table 1 on PDF p. 8, Theorem 6 on p. 14 and Table 2 with the discussion on pp. 15–16.

## Application to ConsensusFast

Try abstracting each honest participant by its immutable vote and the strongest evidence it can still disclose. Compare the recovery proof with a version that remembers only whether a participant has spoken.

## Limits of the comparison

A fair broadcast abstraction must be established for the actual implementation before relying on it. A threshold count that forgets which sender gave a particular report may admit spurious histories. The benchmark has a quantitative termination statement as well.

## Questions using this paper

- [What can a local commitment establish when the last five acknowledgments arrive?](../leads/local-commit.md)

## Concepts

[Lean certificate and replay](../concepts/verification.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Fallback and locks](../concepts/fallback.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Protocol refinement](../concepts/protocol-refinement.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
