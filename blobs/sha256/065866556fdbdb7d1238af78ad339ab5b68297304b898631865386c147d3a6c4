---
id: "connected-consensus"
title: "Multi-Valued Connected Consensus: A New Perspective on Crusader Agreement and Adopt-Commit"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: motivates, target: leads/binding-prefix.md }
  - { rel: motivates, target: leads/trailer-window.md }
  - { rel: motivates, target: leads/provisional-recovery.md }
---

# Multi-Valued Connected Consensus: A New Perspective on Crusader Agreement and Adopt-Commit

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Hagit Attiya, Jennifer L. Welch · 2024 · OPODIS 2023, LIPIcs 286

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.OPODIS.2023.6) · [DOI 10.4230/LIPIcs.OPODIS.2023.6](https://doi.org/10.4230/LIPIcs.OPODIS.2023.6) · Source checked 2026-12-15

## Result

Picture a central undecided state and a path for each value. Correct outputs must lie at distance at most one from one another. Binding fixes a single possible path across all continuations of the first correct decision. Algorithm 3 handles paths of length one or two with n > 3f against malicious processes.

## Where to check

Section 3, pages 6:6–6:7, defines validity, agreement and binding. Theorem 5 and Algorithm 3 cover the n > 3f case.

## Application to ConsensusFast

Try a proof interface with three outcomes for one stage of recovery. A strong outcome for v should force every honest outcome to be at least a tentative v. Then ask which evidence moves a tentative v to a locally validated return.

## Limits of the comparison

A connected set of intermediate outcomes can still include distinct grades. The paper’s validity condition depends on correct inputs. ConsensusFast requires exact final agreement and permits validated values from a faulty proposer.

## Questions using this paper

- [At which event does a single recovery value become inevitable?](../leads/binding-prefix.md)
- [How much queue variation can a priority vote tolerate?](../leads/trailer-window.md)
- [Can a revocable preference speed up a binding vote?](../leads/provisional-recovery.md)

## Concepts

[Decision evidence](../concepts/quorum-certificates.md) · [External validity](../concepts/external-validity.md) · [Fallback and locks](../concepts/fallback.md) · [Lean certificate and replay](../concepts/verification.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
