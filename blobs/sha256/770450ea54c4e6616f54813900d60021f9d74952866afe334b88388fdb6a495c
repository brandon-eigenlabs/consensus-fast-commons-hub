---
id: "rank-conditioning"
title: "Conditioning on the competing rank"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["bottom-k", "rank-majorization", "banyan"]
submissions: []
report-sections: ["related experiments-latency.md#part-predict"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-latency.md }
  - { rel: related, target: concepts/rank-ordering.md }
  - { rel: related, target: concepts/leader-election.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/selector-bound.md }
  - { rel: motivates, target: leads/diverse-predictions.md }
  - { rel: related, target: negatives/overlapping-predictions.md }
---

# Conditioning on the competing rank

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Hold every competing rank fixed before testing a proposal. Its chance of winning depends on the smallest eligible competitor. After a win that threshold is the second-smallest rank. Selecting the set of competitors from the same private observations can change the law of the threshold.

## Check the assumption

Suppose the other proposals already have fixed ranks. Why does the second-best rank enter the probability of a successful prediction?

[Can a peer predict enough to save a reply?](../experiments-latency.md#part-predict)

## Questions to investigate

- [Can different priority orders cover more possible winners?](../leads/diverse-predictions.md)

## Counterexamples and limits

- [The number of correct predictions does not determine coverage](../negatives/overlapping-predictions.md)

## Papers

- [Tighter Estimation using Bottom-k Sketches](../papers.md#bottom-k) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bottom-k.md) (2008)
- [Extreme Points and Majorization: Economic Applications](../papers.md#rank-majorization) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/rank-majorization.md) (2021)
- [Banyan: Fast Rotating Leader BFT](../papers.md#banyan) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/banyan.md) (2024)

## Nearby concepts

[Proposal ranking](../concepts/rank-ordering.md) · [Leader election](../concepts/leader-election.md) · [Sampling risk](../concepts/sampling-risk.md) · [Side information](../concepts/side-information.md) · [Selection probability bound](../concepts/selector-bound.md)
