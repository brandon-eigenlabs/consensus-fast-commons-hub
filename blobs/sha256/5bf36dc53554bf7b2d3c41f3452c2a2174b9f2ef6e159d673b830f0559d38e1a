---
id: "interference-budget"
title: "Robust Priority Assignment for Fixed Priority Real-Time Systems"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/sensitivity-analysis.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: motivates, target: leads/sensitivity-mixture.md }
---

# Robust Priority Assignment for Fixed Priority Real-Time Systems

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

R. I. Davis, A. Burns · 2007 · IEEE RTSS 2007

[Primary source](https://www-users.york.ac.uk/~rd17/papers/Davis-R-RobustPriority.pdf#page=7) · [DOI 10.1109/RTSS.2007.11](https://doi.org/10.1109/RTSS.2007.11) · Source checked 2026-12-15

## Result

Two task orders meet the original deadlines. When extra work can arrive every 100 time units, placing B first tolerates 10 units of interference and placing A first tolerates 9. At a period of 200, placing A first tolerates 18 and B first tolerates 15. Which order is more robust depends on how the interference arrives.

## Where to check

IEEE RTSS 2007, pp. 3–14. In the author manuscript see §§3.1–3.2, Definition 2 and the conditions in §4 on PDF pp. 3–5. The numerical comparison is §5.2, Example 2, Table 3 and Cases 1–3, PDF p. 7.

## Application to ConsensusFast

Test advertisement widths and release changes separately. Two schedules can reverse their ranking as the relative frequency of these perturbations changes. State whether the measured failure is a changed local choice, a delayed callback or a missed horizon.

## Limits of the comparison

The algorithm assumes an analyzable fixed-priority system, monotone interference and conditions on how priority changes affect response times. A packet reordering can change which message gets sent. The theorem gives no global robustness guarantee for an opening schedule.

## Questions using this paper

- [When does a different mix of timing errors reverse the ranking?](../leads/sensitivity-mixture.md)

## Concepts

[Sensitivity analysis](../concepts/sensitivity-analysis.md) · [Timing margin](../concepts/timing-margin.md) · [Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Order of local events](../concepts/event-order.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
