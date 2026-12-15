---
id: "binding-crusader"
title: "Efficient and Adaptively Secure Asynchronous Binary Agreement via Binding Crusader Agreement"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/common-coin.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: motivates, target: leads/binding-prefix.md }
  - { rel: motivates, target: leads/pace-counterfactual.md }
---

# Efficient and Adaptively Secure Asynchronous Binary Agreement via Binding Crusader Agreement

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Ittai Abraham, Naama Ben-David, Sravya Yandamuri · 2022 · ACM PODC 2022

[Primary source](https://opencryptology.org/2022/711) · [DOI 10.1145/3519270.3538426](https://doi.org/10.1145/3519270.3538426) · Source checked 2026-12-15

## Result

When the first honest participant finishes binding crusader agreement, at most one bit remains possible as a nonempty output across all continuations. The strong-coin construction uses that restriction before revealing the coin. A participant with an empty output carries the coin into the next round.

## Where to check

Author manuscript 2022/711, Definitions 2.1 and 3.1, Algorithm 1 and the termination proof of Theorem 3.3.

## Application to ConsensusFast

At the first point when an adversary can learn a random rank, record which alternatives a delayed participant can still enable. A useful progress lemma gives a uniform chance of success against all such continuations.

## Limits of the comparison

The construction composes binary agreement with a coin satisfying an explicit unpredictability condition. ConsensusFast provides secret sharing and requires a separate argument for the distribution of ranks over validated proposals.

## Questions using this paper

- [At which event does a single recovery value become inevitable?](../leads/binding-prefix.md)
- [Does a pacing rule still recover if useful arrival orders disappear?](../leads/pace-counterfactual.md)

## Concepts

[Common randomness](../concepts/common-coin.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Fallback and locks](../concepts/fallback.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
