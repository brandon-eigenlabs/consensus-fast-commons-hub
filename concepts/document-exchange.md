---
id: "document-exchange"
title: "Document exchange"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["optimal-exchange", "deterministic-sketch", "early-exchange"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: side-information.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: motivates, target: leads/row-distance.md }
---

# Document exchange

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

One party sends a summary that lets another recover a related document. A common problem assumes a bound on the edit distance between the two strings. For a row of values, changing the order can invalidate a distance estimate based on set overlap.

## Check the assumption

Measure the bytes needed to repair the two lists when they have little overlap. Which message arrives last?

[When does a short reference identify a vote?](../side-information.md)

## Questions to investigate

- [Can a small difference between sets still need a large edit sketch?](../leads/row-distance.md)

## Papers

- [Optimal Document Exchange and New Codes for Insertions and Deletions](../papers.md#optimal-exchange) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/optimal-exchange.md) (2019)
- [Deterministic Document Exchange Protocols, and Almost Optimal Binary Codes for Edit Errors](../papers.md#deterministic-sketch) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/deterministic-sketch.md) (2018)
- [Efficient Deterministic Single Round Document Exchange for Edit Distance](../papers.md#early-exchange) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/early-exchange.md) (2015)

## Nearby concepts

[Side information](../concepts/side-information.md) · [Wire encoding](../concepts/wire-encoding.md) · [Erasure coding](../concepts/erasure-coding.md)
