---
id: "cost-deciding"
title: "Early-Deciding Consensus is Expensive"
role: paper-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/bibliography.json }
  - { rel: related, target: concepts/early-stopping.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/hidden-paths.md }
  - { rel: motivates, target: leads/paired-tail.md }
  - { rel: motivates, target: leads/delivery-gap.md }
---

# Early-Deciding Consensus is Expensive

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Danny Dolev, Christoph Lenzen · 2013 · ACM PODC 2013, pages 270–279

[Primary source](https://people.csail.mit.edu/clenzen/pubs/DL13early.pdf) · [DOI 10.1145/2484239.2484269](https://doi.org/10.1145/2484239.2484269) · Source checked 2026-12-15

## Result

A fast local decision and the end of all communication create different obligations. Even if decided nodes can still send, a deterministic synchronous binary Byzantine protocol guaranteeing a decision by f + 2 rounds must pay a large worst-case message cost.

## Where to check

Definition 3.1, Theorem 3.2 and the abstract. The theorem treats 1 ≤ f ≤ t/2.

## Application to ConsensusFast

Record the cost of continuing to relay after the first decision. Compute the latency of the last decision separately. A local improvement can simply move the bottleneck.

## Limits of the comparison

The paper uses f for actual faults and t for the budget. Its lower bound concerns deterministic synchronous algorithms with an early guarantee in every execution. A selected set of quick simulations does not supply that guarantee.

## Questions using this paper

- [When does a lower mean hide more slow cases?](../leads/paired-tail.md)
- [Which participant actually sets the time of the last return?](../leads/delivery-gap.md)

## Concepts

[Early deciding and early stopping](../concepts/early-stopping.md) · [Message delays](../concepts/communication-depth.md) · [Lower bounds](../concepts/lower-bounds.md) · [Hidden paths](../concepts/hidden-paths.md)

[Bibliography](../data/bibliography.json) · [BibTeX](../data/bibliography.bib) · [CSL JSON](../data/bibliography.csl.json)
