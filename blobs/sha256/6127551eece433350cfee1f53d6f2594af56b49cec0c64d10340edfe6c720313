---
id: "byz-generals"
title: "The Byzantine Generals Problem"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: motivates, target: leads/observer-replay.md }
---

# The Byzantine Generals Problem

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Leslie Lamport, Robert Shostak, Marshall Pease · 1982 · ACM Transactions on Programming Languages and Systems 4(3)

[Primary source](https://lamport.azurewebsites.net/pubs/byz.pdf#page=4) · [DOI 10.1145/357172.357176](https://doi.org/10.1145/357172.357176) · Source checked 2026-12-15

## Result

With three participants and one possible fault, a recipient cannot tell whether a disagreement came from the sender or from the other recipient. In the oral-message model, applying the honest-sender condition to each recipient separately forces incompatible choices when the sender equivocates.

## Where to check

Interactive consistency conditions and §2 on printed pp. 384–386 (PDF pp. 3–5). Figures 1–2 on p. 385. Assumptions A1–A3 in §3 on p. 387 (PDF p. 6).

## Application to ConsensusFast

Compare what 1 actually received from 0 with what 2 infers from 1’s symbol. Change which participant is faulty while preserving the messages observed at 2. Which extra statement would let 2 distinguish these histories?

## Limits of the comparison

The authors present this example as an informal argument. Their oral-message algorithm assumes that missing messages can be detected. A delayed explicit vote in an asynchronous execution can still arrive, and seven participants exceed the three-party example.

## Questions using this paper

- [Which event could let 6 distinguish the two histories?](../leads/observer-replay.md)

## Concepts

[Equivocation](../concepts/equivocation.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Local knowledge](../concepts/local-knowledge.md) · [Network assumptions](../concepts/network-assumptions.md) · [Lower bounds](../concepts/lower-bounds.md) · [Merging executions](../concepts/execution-merging.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
