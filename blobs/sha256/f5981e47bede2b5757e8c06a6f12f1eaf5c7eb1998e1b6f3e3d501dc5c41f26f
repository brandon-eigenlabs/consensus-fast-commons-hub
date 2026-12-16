---
id: "informed-marking"
title: "The Effect of Packet Loss on Redundancy Elimination in Cellular Wireless Networks"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: motivates, target: leads/context-order.md }
  - { rel: motivates, target: leads/usable-vote.md }
---

# The Effect of Packet Loss on Redundancy Elimination in Cellular Wireless Networks

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Cristian Lumezanu, Katherine Guo, Neil Spring, Bobby Bhattacharjee · 2010 · IMC 2010

[Primary source](https://conferences.sigcomm.org/imc/2010/papers/p294.pdf#page=6) · [DOI 10.1145/1879141.1879179](https://doi.org/10.1145/1879141.1879179) · Source checked 2026-12-15

## Result

The sender substitutes references to previously cached data. If the receiver lacks a packet needed for decoding, it can tell the sender to avoid that packet in future encodings. The paper contrasts immediate feedback in a simulation with a deployment in which further references could already be in flight.

## Where to check

ACM Internet Measurement Conference 2010, pp. 294–300. See §2.2 on p. 295, §4.1 on pp. 298–299 and §4.2 with Figure 6 on p. 299. These are PDF pp. 2, 5 and 6.

## Application to ConsensusFast

After a report of missing context, count the references that were sent before the report reached the encoder. Track what repairs those outstanding votes separately from any change in how future votes are sent.

## Limits of the comparison

The measurements concern cellular packet caches and bandwidth savings. A report can change later compression decisions without fixing an earlier unresolved message. A faulty peer can also remain silent or send inaccurate feedback.

## Questions using this paper

- [Can an earlier or later hint change which value a reference means?](../leads/context-order.md)
- [Which sender benefits from the shortest representation?](../leads/usable-vote.md)

## Concepts

[Blocked decoding](../concepts/blocked-decoding.md) · [Context synchronization](../concepts/context-synchronization.md) · [Side information](../concepts/side-information.md) · [Causal paths](../concepts/causal-paths.md) · [Wire encoding](../concepts/wire-encoding.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
