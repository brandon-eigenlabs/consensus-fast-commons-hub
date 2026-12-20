---
id: "row-distance"
title: "Can a small difference between sets still need a large edit sketch?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["early-exchange", "deterministic-sketch", "optimal-exchange"]
submissions: ["d63ef864-ff84-42b4-9b3b-29e03878c037", "b8016cc3-08b1-4838-a6dd-ef9936c9274d", "2b99c208-78c8-4e05-9499-573f692ceee0"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/document-exchange.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/rank-ordering.md }
---

# Can a small difference between sets still need a large edit sketch?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Measurement

Two reporters can know the same entries in opposite orders. A summary for similar strings needs a defined serialization and a usable bound on distance.

## What to test

Start with the same five values in reverse arrival order. Compare the edit distances before and after canonical sorting. Add an entry that changes rank and charge for the base identifier, the sketch and any recovery attempt.

## What the evidence must show

Require exact validation for reconstructed full entries and fallback when the decoder lacks the promised base.

## When to stop

Stop if the lightest representation that preserves progress is larger or reaches the last voter later than direct transmission.

## Related submissions

- [d63ef864 · Send two batches and wait for a quorum](../submissions/d63ef864.md) · rejected
- [b8016cc3 · Wait for a useful final hint when a short row still fits](../submissions/b8016cc3.md) · rejected
- [2b99c208 · Relax the rank limit only in the last hint batch](../submissions/2b99c208.md) · rejected

## Research to consult

- [Efficient Deterministic Single Round Document Exchange for Edit Distance](../papers.md#early-exchange) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/early-exchange.md) (2015)
- [Deterministic Document Exchange Protocols, and Almost Optimal Binary Codes for Edit Errors](../papers.md#deterministic-sketch) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/deterministic-sketch.md) (2018)
- [Optimal Document Exchange and New Codes for Insertions and Deletions](../papers.md#optimal-exchange) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/optimal-exchange.md) (2019)

## Concepts

[Document exchange](../concepts/document-exchange.md) · [Side information](../concepts/side-information.md) · [Wire encoding](../concepts/wire-encoding.md) · [Proposal ranking](../concepts/rank-ordering.md)

[Research question register](../data/leads.json)
