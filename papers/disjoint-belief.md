---
id: "disjoint-belief"
title: "A Sufficient Condition for Gaining Belief in Byzantine Fault-Tolerant Distributed Systems"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: motivates, target: leads/backup-missing.md }
  - { rel: motivates, target: leads/four-replies.md }
  - { rel: motivates, target: leads/identify-relay.md }
---

# A Sufficient Condition for Gaining Belief in Byzantine Fault-Tolerant Distributed Systems

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Thomas Schlögl, Ulrich Schmid · 2023 · TARK, EPTCS 379, pages 487–506

[Primary source](https://arxiv.org/abs/2304.00389) · [DOI 10.4204/EPTCS.379.37](https://doi.org/10.4204/EPTCS.379.37) · Source checked 2026-12-15

## Result

For a persistent fact, a sufficient condition uses more disjoint chains of appropriate reports than the remaining fault budget. Agents already believed faulty are removed before counting the eligible chains.

## Where to check

Definitions around 3.17 and Theorem 3.18. Page range follows the DOI record for the full 20-page paper.

## Application to ConsensusFast

Draw the identities on every route. Two disjoint sets of last-hop senders can still depend on a single equivocating source. Count that source only once when testing how many faults can explain the observation.

## Limits of the comparison

An absent or slow packet alone gives no warrant to subtract its sender from the fault budget. The theorem also imposes semantic conditions on the reports in a chain.

## Questions using this paper

- [Can a reply exclude a rival without hearing the last voter?](../leads/backup-missing.md)
- [Can one remote observer return with only four confirmations?](../leads/four-replies.md)
- [Must a receiver identify the honest relay?](../leads/identify-relay.md)

## Concepts

[Local knowledge](../concepts/local-knowledge.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Causal paths](../concepts/causal-paths.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
