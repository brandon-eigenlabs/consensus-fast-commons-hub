---
id: "pacing-synchronization"
title: "Understanding the Performance of TCP Pacing"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/incast.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: motivates, target: leads/sensitivity-mixture.md }
---

# Understanding the Performance of TCP Pacing

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Amit Aggarwal, Stefan Savage, Thomas Anderson · 2000 · IEEE INFOCOM 2000, volume 3

[Primary source](https://cseweb.ucsd.edu/~savage/papers/Infocom2000pacing.pdf#page=6) · [DOI 10.1109/INFCOM.2000.832483](https://doi.org/10.1109/INFCOM.2000.832483) · Source checked 2026-12-15

## Result

In the equal-round-trip experiment, paced flows starting together could reach saturation together and reduce their sending rates together. During steady operation the paced flows became less synchronized. The authors distinguish feedback that arrives late in slow start from the mixing of many flows at the bottleneck.

## Where to check

IEEE INFOCOM 2000, vol. 3, pp. 1157–1165. See §VI.B.1 on PDF pp. 5–6 and §VI.B.2 with Figure 8 on PDF p. 6. Compare the opening and steady intervals in the same 50-flow experiment.

## Application to ConsensusFast

Changing all release floors in the same direction can move traffic as a group. Log the relative gaps at the first busy receiver during opening and after the next hint separately. Compare a shared release shift with edits to one sender at a time.

## Limits of the comparison

This is a simulation of loss-based TCP with feedback over many round trips. Repeated window reductions are absent from the finite opening model. The paper motivates phase-specific measurements and supplies no consensus latency prediction.

## Questions using this paper

- [When does a different mix of timing errors reverse the ranking?](../leads/sensitivity-mixture.md)

## Concepts

[Incast](../concepts/incast.md) · [Input pacing](../concepts/input-pacing.md) · [Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Order of local events](../concepts/event-order.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
