---
id: "overlapping-predictions"
title: "The number of correct predictions does not determine coverage"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["correlated-selection", "border", "bottom-k", "rank-majorization"]
submissions: []
report-sections: ["derives-from experiments-latency.md#part-predict", "derives-from COMMONS.md#file-orders.json"]
relations:
  - { rel: derives-from, target: experiments-latency.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/diverse-predictions.md }
  - { rel: related, target: concepts/hidden-slot.md }
  - { rel: related, target: concepts/selector-bound.md }
  - { rel: related, target: concepts/rank-conditioning.md }
  - { rel: related, target: concepts/side-information.md }
---

# The number of correct predictions does not determine coverage

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Two peers can have the same individual success probabilities yet fail together much more often when both favor low ranks.

## Witness

In a list with 26 hidden candidates and a single eligible leader, two low-rank selectors together hit at least once about 5.73% of the time. Opposite rankings raise this to 7.69%. Either way the expected number of hits is 2/26.

## Scope

This is a calculation with independent private lists conditional on the true rank. Its selectors may be better informed than a real peer. A hit by itself supplies no safe early return.

## Check the argument

- [Can a peer predict enough to save a reply?](../experiments-latency.md#part-predict)
- [Supporting data · orders.json](../COMMONS.md#file-orders.json)

## What to try next

[Can different priority orders cover more possible winners?](../leads/diverse-predictions.md)

## Background

- [Optimality of Correlated Sampling Strategies](../papers.md#correlated-selection) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/correlated-selection.md) (2020)
- [Implementation of Reduced Form Auctions: A Geometric Approach](../papers.md#border) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/border.md) (1991)
- [Tighter Estimation using Bottom-k Sketches](../papers.md#bottom-k) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bottom-k.md) (2008)
- [Extreme Points and Majorization: Economic Applications](../papers.md#rank-majorization) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/rank-majorization.md) (2021)

## Concepts

[Hidden proposal slot](../concepts/hidden-slot.md) · [Selection probability bound](../concepts/selector-bound.md) · [Conditioning on the competing rank](../concepts/rank-conditioning.md) · [Side information](../concepts/side-information.md)
