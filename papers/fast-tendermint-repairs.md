---
id: "fast-tendermint-repairs"
title: "Revisiting Fast Tendermint: An Agreement Violation and Two Repairs"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: motivates, target: leads/two-receivers.md }
  - { rel: motivates, target: leads/retain-first.md }
---

# Revisiting Fast Tendermint: An Agreement Violation and Two Repairs

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Alejandro Ranchal-Pedrosa · 2026 · arXiv preprint 2610.16442v2

[Primary source](https://arxiv.org/pdf/2610.16442v2#page=3) · [DOI 10.48550/arXiv.2610.16442](https://doi.org/10.48550/arXiv.2610.16442) · Source checked 2026-12-15

## Result

To rule out a decision for x from a single round’s signed votes, count distinct signers whose observed votes exclude x. At least 2f + 1 such signers leave too few possible supporters for n − f votes. With one record per sender, a set that passes this test for every value rules out a decision in that round. The author traces a missed update in the original protocol and explains the revised transition.

## Where to check

Version 2, §2.1, Definition 1 and Lemmas 2–3, PDF p. 3. Section 3, Lemma 4 on p. 4. The arXiv record says “Two Repairs” and the PDF title says “Its Repairs”.

## Application to ConsensusFast

For each possible value, erase the two strongest apparent objections as possible Byzantine votes. An unresolved symbol or a flexible row that could support the value supplies no objection. Test the remaining exclusions before allowing recovery to forget the round.

## Limits of the comparison

The counterexample concerns the original Fast Tendermint specification. The claim that every quorum supplies either a value certificate or enough exclusions requires n ≥ 5f + 1. Signatures also let later recipients check evidence they did not receive directly.

## Questions using this paper

- [Can a mixed vote set justify a permanent refusal?](../leads/two-receivers.md)
- [What must a switching voter remember about its first vote?](../leads/retain-first.md)

## Concepts

[Evidence carried into recovery](../concepts/recovery-evidence.md) · [Equivocation](../concepts/equivocation.md) · [Optimistic decisions](../concepts/fast-path.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Neutral reports](../concepts/neutral-report.md) · [Refusals and contrary votes](../concepts/refusals.md) · [Retaining evidence across stages](../concepts/retained-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
