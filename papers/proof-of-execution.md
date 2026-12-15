---
id: "proof-of-execution"
title: "Proof-of-Execution: Reaching Consensus through Fault-Tolerant Speculation"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: motivates, target: leads/provisional-recovery.md }
  - { rel: motivates, target: leads/frozen-cut.md }
---

# Proof-of-Execution: Reaching Consensus through Fault-Tolerant Speculation

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Suyash Gupta, Jelle Hellings, Sajjad Rahnama, Mohammad Sadoghi · 2021 · EDBT, pages 301–312

[Primary source](https://openproceedings.org/2021/conf/edbt/p111.pdf) · [DOI 10.5441/002/edbt.2021.27](https://doi.org/10.5441/002/edbt.2021.27) · Source checked 2026-12-15

## Result

In the threshold-signature version the primary certifies support before replicas execute. A client gathers n − f identical reports. This leaves at least n − 2f honest executors whose history matters during recovery.

## Where to check

Section 3.2, especially Figure 2 and page 304. Section 3.3 describes recovery.

## Application to ConsensusFast

Trace what the later participants can learn if the client disappears. For seven replicas, three honest witnesses to execution may survive among the original five. Their records must describe the same action.

## Limits of the comparison

A report of speculative execution follows a certified proposal in this example. Four unconfirmed votes and a fifth sender with an incomplete view are different evidence.

## Questions using this paper

- [Can a revocable preference speed up a binding vote?](../leads/provisional-recovery.md)
- [What does a reply still permit its sender to do?](../leads/frozen-cut.md)

## Concepts

[Speculative replies](../concepts/speculative-replies.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Decision evidence](../concepts/quorum-certificates.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
