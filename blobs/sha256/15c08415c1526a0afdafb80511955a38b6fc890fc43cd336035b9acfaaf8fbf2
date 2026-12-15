---
id: "uniform-adopt-commit"
title: "Optimal Signature-Free Consensus Made Simple"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: motivates, target: leads/two-receivers.md }
---

# Optimal Signature-Free Consensus Made Simple

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Antonio J. Fernández-Pinto, Manuel Bravo, Gregory Chockler, Alexey Gotsman · 2026 · arXiv preprint 2611.41761v1, extended version for OPODIS 2026

[Primary source](https://arxiv.org/pdf/2611.41761v1#page=10) · [DOI 10.48550/arXiv.2611.41761](https://doi.org/10.48550/arXiv.2611.41761) · Source checked 2026-12-15

## Result

A process keeps the first vote from each sender. It can announce a neutral candidate after finding n − f votes in which no value occurs n − 2f times. A local intersection argument prevents a correct sender from announcing that candidate and a commitment. A separate relay step ensures that an adoption can spread even when faulty senders withhold their earlier messages.

## Where to check

Version 1, §5, Figure 4, lines 57–84, Lemmas 1–2 and Theorem 3, PDF pp. 9–11. The consensus latency statement is Corollary 10 on p. 14.

## Application to ConsensusFast

At seven participants, try five reports split 2, 2 and 1. A neutral announcement based on that split must stay incompatible with a five-vote commitment even after the last two reports arrive. Repeat the check when one report can support several rosters.

## Limits of the comparison

The vote array has one immutable value per sender. Reinterpreting a row after a later message changes the local intersection argument. The full protocol assumes partial synchrony and its proposal-validity rule differs from local validation here.

## Questions using this paper

- [Can a mixed vote set justify a permanent refusal?](../leads/two-receivers.md)

## Concepts

[Adopting a preference](../concepts/adoption.md) · [Neutral reports](../concepts/neutral-report.md) · [Fallback and locks](../concepts/fallback.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Refusals and contrary votes](../concepts/refusals.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
