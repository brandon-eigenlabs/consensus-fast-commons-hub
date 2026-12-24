---
id: "sampling-risk"
title: "Sampling risk"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["probabilistic-quorums", "scalable-brb", "dynamic-brb", "scalable-accountability", "bottom-k", "border", "rank-majorization", "correlated-selection", "statistical-equality", "common-random-numbers", "performance-profiles", "tail-at-scale"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: switches.md }
  - { rel: related, target: submissions/418b1908.md }
  - { rel: related, target: submissions/d956fac3.md }
  - { rel: related, target: submissions/f30463b5.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-load.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/rank-conditioning.md }
  - { rel: related, target: concepts/selector-bound.md }
  - { rel: related, target: concepts/performance-profile.md }
  - { rel: related, target: concepts/sensitivity-analysis.md }
  - { rel: motivates, target: leads/sampling-guard.md }
  - { rel: motivates, target: leads/launch-margin.md }
  - { rel: motivates, target: leads/rare-losses.md }
  - { rel: related, target: negatives/wins-or-time.md }
  - { rel: related, target: negatives/timing-reversal.md }
---

# Sampling risk

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A small random subset may miss every honest witness of an earlier action. Separate the probability of choosing a bad subset from the consequence of using it. A missed opportunity for a fast return can be acceptable when a later path is safe and live. A possible pair of contradictory decisions violates agreement.

## Check the assumption

When one identity is the last possible witness, what happens on a sample that misses it?

[How many backup voters can change sides?](../switches.md)

## Questions to investigate

- [Can a sample guide timing without weakening the agreement test?](../leads/sampling-guard.md)
- [Which order changes actually move the last decision?](../leads/launch-margin.md)
- [How much can a higher win count hide?](../leads/rare-losses.md)

## Counterexamples and limits

- [A higher win count can hide a slower mean](../negatives/wins-or-time.md)
- [More early finishes can still raise the worst time](../negatives/timing-reversal.md)

## Submission studies

- [418b1908 · Hold a backup vote when the primary arrives second](../submissions/418b1908.md) · rejected
- [d956fac3 · Vary backup delays with the first two or three advertisements](../submissions/d956fac3.md) · rejected
- [f30463b5 · Sender 4 wins most local trials and loses the official comparison](../submissions/f30463b5.md) · rejected

## Papers

- [Probabilistic Quorum Systems](../papers.md#probabilistic-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/probabilistic-quorums.md) (2001)
- [Scalable Byzantine Reliable Broadcast](../papers.md#scalable-brb) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/scalable-brb.md) (2019)
- [Dynamic Probabilistic Reliable Broadcast](../papers.md#dynamic-brb) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/dynamic-brb.md) (2025)
- [Scalable Accountable Byzantine Agreement and Beyond](../papers.md#scalable-accountability) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/scalable-accountability.md) (2026)
- [Tighter Estimation using Bottom-k Sketches](../papers.md#bottom-k) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bottom-k.md) (2008)

[All related entries in the concept index](../concepts.md#sampling-risk)

## Nearby concepts

[Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Quorum load](../concepts/quorum-load.md) · [Lean certificate and replay](../concepts/verification.md) · [Conditioning on the competing rank](../concepts/rank-conditioning.md) · [Selection probability bound](../concepts/selector-bound.md) · [Performance profile](../concepts/performance-profile.md) · [Sensitivity analysis](../concepts/sensitivity-analysis.md)
