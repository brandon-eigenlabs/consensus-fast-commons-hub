---
id: "fastpass"
title: "Fastpass: A Centralized “Zero-Queue” Datacenter Network"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/critical-path-switch.md }
  - { rel: related, target: concepts/incast.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: motivates, target: leads/callback-crossover.md }
---

# Fastpass: A Centralized “Zero-Queue” Datacenter Network

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Jonathan Perry, Amy Ousterhout, Hari Balakrishnan, Devavrat Shah, Hans Fugal · 2014 · ACM SIGCOMM 2014

[Primary source](https://people.csail.mit.edu/alizadeh/courses/6.888/papers/fastpass.pdf#page=3) · [DOI 10.1145/2619239.2626309](https://doi.org/10.1145/2619239.2626309) · Source checked 2026-12-15

## Result

A central arbiter assigns transmission slots and paths. It selects feasible source and destination pairs until it cannot add another pending demand in a slot. Under full bisection bandwidth, that step checks whether the source or destination is already in use. Requesting a slot takes time too.

## Where to check

Proceedings, pp. 307–318. In the linked PDF see Figure 2 on p. 2, then §§2.1 and 3–3.1 on p. 3, including footnote 2 on endpoint constraints.

## Application to ConsensusFast

For an offline comparison, give a scheduler both candidate release times and ask which transmissions it would separate at the same receiver. Then identify the observations a sender would need to reproduce that order locally.

## Limits of the comparison

A feasible maximal matching need not have the most pairs. Even a globally coordinated link schedule would leave callback costs to model. ConsensusFast has no trusted slot allocator or simultaneous view of the queues.

## Questions using this paper

- [How much spacing actually reverses a pair of replies?](../leads/callback-crossover.md)

## Concepts

[Critical path switch](../concepts/critical-path-switch.md) · [Incast](../concepts/incast.md) · [Input pacing](../concepts/input-pacing.md) · [Queue headroom](../concepts/queue-headroom.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
