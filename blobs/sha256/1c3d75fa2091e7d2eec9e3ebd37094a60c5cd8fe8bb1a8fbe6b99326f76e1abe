---
id: "orcaella"
title: "Orcaella: Hybrid Fault Tolerance with Client-Selectable Finality Latency"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/recovery-threshold.md }
  - { rel: motivates, target: leads/recover-six-from-five.md }
---

# Orcaella: Hybrid Fault Tolerance with Client-Selectable Finality Latency

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Lefteris Kokoris-Kogias, Alberto Sonnino · 2026 · arXiv preprint 2607.04789v1

[Primary source](https://arxiv.org/pdf/2607.04789v1#page=5) · [DOI 10.48550/arXiv.2607.04789](https://doi.org/10.48550/arXiv.2607.04789) · Source checked 2026-12-15

## Result

In the authors’ template, q matching votes suffice for a fast commit. Recovery collects q reports and must carry forward any digest meeting its threshold k. Combining the liveness, reachability and exclusivity constraints gives n ≥ 5f + 3c + 1 with f Byzantine faults and c additional crash faults.

## Where to check

Version 1, §II on PDF p. 2 and §IV on p. 5. See the vote-counting restriction immediately before Theorem 1 and the three inequalities in its proof.

## Application to ConsensusFast

Separate two counts at recovery. How many reports must repeat a possible earlier decision, and how many may name its rival? Recompute both when six votes can decide, five reports suffice for recovery and a proven fault lies outside those five.

## Limits of the comparison

This result concerns a particular view change under partial synchrony. A participant silent on a measured fast path can still equivocate in a safety execution. Reclassifying two Byzantine faults as two crash-only faults would discard those executions.

## Questions using this paper

- [Can five reports preserve a decision made from six votes?](../leads/recover-six-from-five.md)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Possible fault sets](../concepts/fault-sets.md) · [Excluding a known fault](../concepts/excluded-fault.md) · [Lower bounds](../concepts/lower-bounds.md) · [Threshold for recovering a prior decision](../concepts/recovery-threshold.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
