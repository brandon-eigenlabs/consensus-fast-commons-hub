---
id: "ditto"
title: "Jolteon and Ditto: Network-Adaptive Efficient Consensus with Asynchronous Fallback"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/common-coin.md }
  - { rel: related, target: concepts/leader-election.md }
  - { rel: motivates, target: leads/provisional-recovery.md }
---

# Jolteon and Ditto: Network-Adaptive Efficient Consensus with Asynchronous Fallback

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Rati Gelashvili, Lefteris Kokoris-Kogias, Alberto Sonnino, Alexander Spiegelman, Zhuolun Xiang · 2022 · Financial Cryptography and Data Security 2022, LNCS 13411

[Primary source](https://fc22.ifca.ai/preproceedings/35.pdf) · [DOI 10.1007/978-3-031-18283-9_14](https://doi.org/10.1007/978-3-031-18283-9_14) · Source checked 2026-12-15

## Result

Ditto combines a leader-led chain with an asynchronous recovery protocol. A coin selects which fallback chain gets endorsed. Voting rules relate that chain to the certificates replicas use on the normal path.

## Where to check

Conference preprint, Section 4 and Figure 5. Theorems 3 and 4 treat safety and liveness.

## Application to ConsensusFast

Draw the two directions of the handoff. Which constraint on a fallback candidate survives a fast vote? Which candidate or lock constrains a participant that returns to the normal path after seeing a fallback message?

## Limits of the comparison

This is replicated state with threshold signatures, signed certificates and a coin. ConsensusFast provides different primitives. The proof obligations live in the one-shot vote, state and lock transitions.

## Questions using this paper

- [Can a revocable preference speed up a binding vote?](../leads/provisional-recovery.md)

## Concepts

[Fallback and locks](../concepts/fallback.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Common randomness](../concepts/common-coin.md) · [Leader election](../concepts/leader-election.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
