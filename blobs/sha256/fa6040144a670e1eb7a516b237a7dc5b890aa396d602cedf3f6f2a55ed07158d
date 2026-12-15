---
id: "asymmetric-bosco"
title: "Introduction to Consensus in Weakly Byzantine Asynchronous Environments"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: motivates, target: leads/symbolic-vote.md }
  - { rel: motivates, target: leads/neutral-versus-absent.md }
---

# Introduction to Consensus in Weakly Byzantine Asynchronous Environments

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Aleksander Kampa · 2023 · 5th Distributed Ledger Technology Workshop, CEUR Workshop Proceedings 3460

[Primary source](https://ceur-ws.org/Vol-3460/papers/DLT_2023_paper_18.pdf) · Source checked 2026-12-15

## Result

W-Bosco-0 favors one binary outcome. With t total faults and up to t′ Byzantine faults, its first stage waits for n − t votes, decides zero above t + 2t′ votes for zero and adopts zero for the underlying consensus above t′ votes for zero.

## Where to check

Section 3.1, PDF p. 2, and Section 6, Table 7 and conditions T2–T3, PDF p. 7.

## Application to ConsensusFast

Can a preferred primary value have a strict early-return condition and a weaker adoption condition that every honest fallback must pass, even when the primary presents different values to different recipients?

## Limits of the comparison

Preference for a fixed bit differs from preference for an equivocating sender’s proposal. With n = 7 and t = t′ = 2 the fast threshold is seven, beyond the initial wait for five. The paper also requires the output bit to originate at a correct participant.

## Questions using this paper

- [What makes an omitted vote recoverable?](../leads/symbolic-vote.md)
- [When can silence stand in for a neutral report?](../leads/neutral-versus-absent.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Fallback and locks](../concepts/fallback.md) · [External validity](../concepts/external-validity.md) · [Adopting a preference](../concepts/adoption.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
