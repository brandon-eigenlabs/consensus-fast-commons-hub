---
id: "selector-bound"
title: "Selection probability bound"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["border", "rank-majorization"]
submissions: []
report-sections: ["related experiments-latency.md#part-clipped"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-latency.md }
  - { rel: related, target: submissions/621a7454.md }
  - { rel: related, target: concepts/hidden-slot.md }
  - { rel: related, target: concepts/rank-conditioning.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: motivates, target: leads/diverse-predictions.md }
  - { rel: related, target: negatives/overlapping-predictions.md }
---

# Selection probability bound

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

When one hidden slot is uniform among 26 independent candidates, any rule choosing at most one slot can hit the target in a set A only if A contains an available candidate. This constrains the total success probability on A even for a rule that concentrates on a few favored ranks.

## Check the assumption

How many possible guesses from a fixed set of ranks can one peer make when the target label is still hidden?

[A stronger bound on predicting the winning value](../experiments-latency.md#part-clipped)

## Questions to investigate

- [Can different priority orders cover more possible winners?](../leads/diverse-predictions.md)

## Counterexamples and limits

- [The number of correct predictions does not determine coverage](../negatives/overlapping-predictions.md)

## Submission studies

- [621a7454 · Redistribute early hints away from the last vote](../submissions/621a7454.md) · rejected

## Papers

- [Implementation of Reduced Form Auctions: A Geometric Approach](../papers.md#border) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/border.md) (1991)
- [Extreme Points and Majorization: Economic Applications](../papers.md#rank-majorization) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/rank-majorization.md) (2021)

## Nearby concepts

[Hidden proposal slot](../concepts/hidden-slot.md) · [Conditioning on the competing rank](../concepts/rank-conditioning.md) · [Sampling risk](../concepts/sampling-risk.md) · [Lower bounds](../concepts/lower-bounds.md)
