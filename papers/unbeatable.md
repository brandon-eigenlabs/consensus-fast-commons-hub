---
id: "unbeatable"
title: "Unbeatable consensus"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/hidden-paths.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/early-stopping.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: motivates, target: leads/missing-chain.md }
---

# Unbeatable consensus

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Armando Castañeda, Yannai A. Gonczarowski, Yoram Moses · 2022 · Distributed Computing 35, 123–143

[Primary source](https://yannai.gonch.name/scientific/papers/2014-consensus-dc.pdf#page=8) · [DOI 10.1007/s00446-021-00417-3](https://doi.org/10.1007/s00446-021-00417-3) · Source checked 2026-12-15

## Result

For a synchronous full-information crash protocol, a process that has seen no initial zero can determine that no active process knows of a zero precisely when it has a fully revealed time. An unrevealed position at every time can allow a chain carrying a hidden zero.

## Where to check

Section 4, Theorems 2 and 3, Lemma 7, and the standard implementation of Opt₀. Journal pp. 129–131, PDF pp. 7–9.

## Application to ConsensusFast

Remove one reply from a proposed return test. At each successive local step, write down whose earlier observation is still unknown. Test whether those observations can convey a value to a second learner.

## Limits of the comparison

Hidden paths in this result rely on synchronous round structure, binary inputs and crashes. A Byzantine sender can also make incompatible claims. Realizability of the guessed path needs its own proof.

## Questions using this paper

- [Can the missing reply hide a chain of earlier endorsements?](../leads/missing-chain.md)

## Concepts

[Hidden paths](../concepts/hidden-paths.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Local knowledge](../concepts/local-knowledge.md) · [Early deciding and early stopping](../concepts/early-stopping.md) · [Causal paths](../concepts/causal-paths.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
