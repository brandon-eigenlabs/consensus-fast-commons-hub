---
id: "hotstuff-one"
title: "HotStuff-1: Linear Consensus with One-Phase Speculation"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: motivates, target: leads/frozen-cut.md }
---

# HotStuff-1: Linear Consensus with One-Phase Speculation

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Dakai Kang, Suyash Gupta, Dahlia Malkhi, Mohammad Sadoghi · 2025 · Proceedings of the ACM on Management of Data 3(3), article 171

[Primary source](https://arxiv.org/abs/2408.04728) · [DOI 10.1145/3725308](https://doi.org/10.1145/3725308) · Source checked 2026-12-15

## Result

The prefix rule conditions speculative execution on a predecessor already known to commit. A second rule connects a proposal and its prepare certificate across adjacent views. These conditions restrict when an early client response is useful.

## Where to check

Preprint Section 3, Definitions 3.1 and 3.2, and the discussion of rollback that follows.

## Application to ConsensusFast

Identify the exact prior fact an early sender may assume. For one-shot agreement it might concern a previous positive report and the impossibility of later helping a conflicting branch.

## Limits of the comparison

This is a protocol for ordered transactions. The prefix in its rule is a history of transactions. Short bit strings used as matching hints in the competition have a separate meaning.

## Questions using this paper

- [What does a reply still permit its sender to do?](../leads/frozen-cut.md)

## Concepts

[Speculative replies](../concepts/speculative-replies.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Optimistic decisions](../concepts/fast-path.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
