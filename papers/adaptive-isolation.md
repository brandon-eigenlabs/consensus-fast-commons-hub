---
id: "adaptive-isolation"
title: "Asynchronous Byzantine Agreement with Subquadratic Communication"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/branch-replay.md }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: motivates, target: leads/middle-branch.md }
---

# Asynchronous Byzantine Agreement with Subquadratic Communication

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Erica Blum, Jonathan Katz, Chen-Da Liu-Zhang, Julian Loss · 2020 · TCC 2020

[Primary source](https://crypto-test.ethz.ch/publications/files/BKLL20.pdf#page=21) · [DOI 10.1007/978-3-030-64375-1_13](https://doi.org/10.1007/978-3-030-64375-1_13) · Source checked 2026-12-15

## Result

In a message lower bound for setup-free asynchronous binary agreement, an adversary isolates one honest party. It simulates two executions and controls how each simulated message reaches a real participant. It can corrupt a previously honest endpoint when communication with that party requires it.

## Where to check

Proceedings, pp. 353–380. In the authors’ manuscript see §7 on PDF pp. 18–21. Theorem 17 starts on p. 19. The delivery rules continue on p. 20 and Figure 6 on p. 21 compares the three executions.

## Application to ConsensusFast

Draw the same message-by-message comparison for a proposed split reply or an incomplete relay. Mark each sender who must give two incompatible answers. Check the whole list against the two identities selected at the start of each outside execution.

## Limits of the comparison

The attack uses adaptive corruption and a binary validity condition. The challenge fixes the faulty pair within an execution and allows a locally validated value proposed by a faulty participant. The paper’s expected message bound gives no lower bound in nanoseconds here.

## Questions using this paper

- [Can one recovery return be replayed on both sides?](../leads/middle-branch.md)

## Concepts

[Replaying one return](../concepts/branch-replay.md) · [Merging executions](../concepts/execution-merging.md) · [Possible fault sets](../concepts/fault-sets.md) · [Lower bounds](../concepts/lower-bounds.md) · [Network assumptions](../concepts/network-assumptions.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
