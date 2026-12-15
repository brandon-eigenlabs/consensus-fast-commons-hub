---
id: "kudzu"
title: "Kudzu: Fast and Simple High-Throughput BFT"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: motivates, target: leads/symbolic-vote.md }
  - { rel: motivates, target: leads/two-early-rows.md }
---

# Kudzu: Fast and Simple High-Throughput BFT

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Victor Shoup, Jakub Sliwinski, Yann Vonlanthen · 2025 · DISC 2025, 42:1–42:19

[Primary source](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.DISC.2025.42) · [DOI 10.4230/LIPIcs.DISC.2025.42](https://doi.org/10.4230/LIPIcs.DISC.2025.42) · Source checked 2026-12-15

## Result

A fast certificate leaves at most p honest first voters for other blocks. Therefore f + p + 1 first votes for a block exclude any competing fast finalization. If the observed total minus the largest count for any one block reaches that threshold, no block can have fast finality.

## Where to check

Section 3 and Eq. (1), pp. 42:4–42:5. Section 5.1, Lemmas 6–8, pp. 42:12–42:13.

## Application to ConsensusFast

If a single honest dissenter implies that the primary is faulty, how many explicit contrary reports from the other followers exclude a particular fast result? Count distinct identities and exclude the primary before applying the reduced fault budget.

## Limits of the comparison

The signed atomic broadcast protocol assumes n ≥ 3f + 2p + 1 and uses synchrony intervals for progress. With seven replicas and f = 2 this parameterization allows p = 0 only. Using p = 1 here would require a different argument.

## Questions using this paper

- [What makes an omitted vote recoverable?](../leads/symbolic-vote.md)
- [Is one early report more useful than two?](../leads/two-early-rows.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Adopting a preference](../concepts/adoption.md) · [Neutral reports](../concepts/neutral-report.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
