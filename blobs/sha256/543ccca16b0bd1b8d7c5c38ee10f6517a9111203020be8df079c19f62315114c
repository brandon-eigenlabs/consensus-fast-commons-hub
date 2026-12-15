---
id: "bracha"
title: "Asynchronous Byzantine Agreement Protocols"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: motivates, target: leads/commit-bridge.md }
  - { rel: motivates, target: leads/broadcast-transfer.md }
---

# Asynchronous Byzantine Agreement Protocols

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Gabriel Bracha · 1987 · Information and Computation 75(2)

[Primary source](https://doi.org/10.1016/0890-5401%2887%2990054-X) · [DOI 10.1016/0890-5401(87)90054-X](https://doi.org/10.1016/0890-5401%2887%2990054-X) · Source checked 2026-12-15

## Result

A broadcast protocol filters the messages that can affect a process’s state. Bracha uses this constraint on Byzantine behavior to build randomized agreement for fewer than one third faulty processes.

## Where to check

Abstract and article, pages 130–143.

## Application to ConsensusFast

Separate evidence for relaying a value from evidence for delivering it. When combining a relay with a vote, check that a single delivery still forces eventual delivery to other honest nodes under the required premises.

## Limits of the comparison

Agreement on a value broadcast by one sender is one component of multi-valued agreement. It leaves the choice among senders to a separate protocol.

## Questions using this paper

- [Can an early decision survive a partial view?](../leads/commit-bridge.md)
- [When can an optimistic broadcast result help?](../leads/broadcast-transfer.md)

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Quorum intersection](../concepts/quorum-intersection.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
