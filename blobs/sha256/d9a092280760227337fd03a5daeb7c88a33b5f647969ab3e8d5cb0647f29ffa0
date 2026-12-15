---
id: "finwhale"
title: "FinWhale: An Optimally Resilient 2 Rounds Terminating DAG Protocol"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: motivates, target: leads/symbolic-vote.md }
  - { rel: motivates, target: leads/neutral-versus-absent.md }
---

# FinWhale: An Optimally Resilient 2 Rounds Terminating DAG Protocol

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Razya Ladelsky, Roy Friedman · 2026 · DISC 2026, 2:1–2:22

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2026.2) · [DOI 10.4230/LIPIcs.DISC.2026.2](https://doi.org/10.4230/LIPIcs.DISC.2026.2) · Source checked 2026-12-15

## Result

With n = 3f + 2p − 1, a leader block can be committed directly on references from n − p distinct validators in the next round. Later blocks preserve evidence of possible fast commits. Once conflicting leader blocks are exposed, a validator can collect n − f parents excluding that leader, leaving at most f − 1 faulty parents.

## Where to check

Definition 1 and the fast commit and equivocation rules, pp. 2:7–2:8. Lemma 16 and Theorem 17, p. 2:22.

## Application to ConsensusFast

For seven validators, f = 2 and p = 1, six references suffice in this protocol. Which recovery observations would establish that the primary must be faulty if a symbolic voter actually endorsed a different value?

## Limits of the comparison

FinWhale orders blocks under partial synchrony and verifiable block histories. The two-delay guarantee assumes an honest leader, suitable network timing and enough responsive validators. A report that names no value supplies weaker evidence than a reference to a specific block.

## Questions using this paper

- [What makes an omitted vote recoverable?](../leads/symbolic-vote.md)
- [When can silence stand in for a neutral report?](../leads/neutral-versus-absent.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Non-equivocation](../concepts/non-equivocation.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Equivocation](../concepts/equivocation.md) · [Possible fault sets](../concepts/fault-sets.md) · [Neutral reports](../concepts/neutral-report.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
