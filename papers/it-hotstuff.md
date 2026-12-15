---
id: "it-hotstuff"
title: "Information Theoretic HotStuff"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: motivates, target: leads/retain-first.md }
---

# Information Theoretic HotStuff

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ittai Abraham, Gilad Stern · 2021 · OPODIS 2020, LIPIcs 184, article 11

[Primary source](https://drops.dagstuhl.de/storage/00lipics/lipics-vol184-opodis2020/LIPIcs.OPODIS.2020.11/LIPIcs.OPODIS.2020.11.pdf#page=11) · [DOI 10.4230/LIPIcs.OPODIS.2020.11](https://doi.org/10.4230/LIPIcs.OPODIS.2020.11) · Source checked 2026-12-15

## Result

To move away from a locked value, a party checks a proposal’s view information and f + 1 supporting reports. A report can qualify through either a sufficiently recent different value or a retained earlier view witnessing a change. Lemma 10 identifies conditions on a correct party’s second-stage state that guarantee f + 1 honest first-stage witnesses can supply that support.

## Where to check

Algorithms 6–7 and Lemma 10, pp. 11:10–11:11. See also Lemma 5 on p. 11:8 and Theorem 12 on p. 11:12.

## Application to ConsensusFast

Compare two histories that end with the same latest value. Keep the view of the last different value in just one history. Test whether removing that field loses the witnesses needed to reopen an obsolete lock.

## Limits of the comparison

These reports summarize a particular sequence of quorum-backed stages. Three ordinary disagreements at seven participants cannot substitute for those stages. The progress proof also relies on partial synchrony.

## Questions using this paper

- [What must a switching voter remember about its first vote?](../leads/retain-first.md)

## Concepts

[Fallback and locks](../concepts/fallback.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Local knowledge](../concepts/local-knowledge.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Binding a vote](../concepts/binding.md) · [Retaining evidence across stages](../concepts/retained-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
