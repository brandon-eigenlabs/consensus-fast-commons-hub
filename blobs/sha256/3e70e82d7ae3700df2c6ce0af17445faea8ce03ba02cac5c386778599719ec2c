---
id: "list-schedules"
title: "Bounds for Certain Multiprocessing Anomalies"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: motivates, target: leads/packet-order.md }
---

# Bounds for Certain Multiprocessing Anomalies

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

R. L. Graham · 1966 · Bell System Technical Journal 45(9)

[Primary source](https://mathweb.ucsd.edu/~ronspubs/66_04_multiprocessing.pdf#page=11) · [DOI 10.1002/j.1538-7305.1966.tb01709.x](https://doi.org/10.1002/j.1538-7305.1966.tb01709.x) · Source checked 2026-12-15

## Result

On identical processors each newly free processor takes the first available task in a fixed list. In Example 6, shortening some initial tasks lets their processors start other work before a common prerequisite finishes. Work on the last dependency chain now finishes later.

## Where to check

Bell System Technical Journal 45(9), pp. 1563–1581. See the scheduling rule on p. 1564 and Example 6 on pp. 1573–1575. The two diagrams occupy PDF pp. 12 and 13.

## Application to ConsensusFast

Write down which packet enters the receiver queue first before and after shortening one vote. If a different callback starts first, the last required report can be processed later even though every sender has at most as many bytes to send.

## Limits of the comparison

The paper schedules tasks with fixed precedence constraints. Here senders can change their next messages after receiving a vote. The paper’s ratio bound for list scheduling cannot be used to bound a consensus execution.

## Questions using this paper

- [When can a shorter vote delay agreement?](../leads/packet-order.md)

## Concepts

[Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Order of local events](../concepts/event-order.md) · [Causal paths](../concepts/causal-paths.md) · [Timing margin](../concepts/timing-margin.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
