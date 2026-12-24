---
id: "progress-estimation"
title: "Progress estimation"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["locher-failure", "random-asynchrony", "finite-counter-verification", "chitu", "tail-at-scale", "instant-decode", "budgeted-coverage", "adaptive-bqs"]
submissions: []
report-sections: ["related experiments-recovery.md#part-report-timing"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/f65a6a47.md }
  - { rel: related, target: submissions/6bf452f6.md }
  - { rel: related, target: submissions/6c890c93.md }
  - { rel: related, target: submissions/28c427b2.md }
  - { rel: related, target: submissions/7a2ce48d.md }
  - { rel: related, target: submissions/d197dff8.md }
  - { rel: related, target: submissions/63a94a20.md }
  - { rel: related, target: submissions/c5b58667.md }
  - { rel: related, target: submissions/1ced3b11.md }
  - { rel: related, target: submissions/30ffccc4.md }
  - { rel: related, target: submissions/663430bd.md }
  - { rel: related, target: submissions/36130759.md }
  - { rel: related, target: submissions/aa4d049d.md }
  - { rel: related, target: submissions/6dcbb17a.md }
  - { rel: related, target: submissions/3fda565a.md }
  - { rel: related, target: submissions/ee64fa09.md }
  - { rel: related, target: submissions/68086856.md }
  - { rel: related, target: submissions/7922cfab.md }
  - { rel: related, target: submissions/1bc7fde5.md }
  - { rel: related, target: submissions/214b77e5.md }
  - { rel: related, target: submissions/5acab2a0.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/performance-profile.md }
  - { rel: related, target: concepts/prefetch-timeliness.md }
  - { rel: motivates, target: leads/quiet-check.md }
  - { rel: motivates, target: leads/pace-counterfactual.md }
  - { rel: motivates, target: leads/trailer-window.md }
  - { rel: motivates, target: leads/callback-order.md }
  - { rel: motivates, target: leads/rare-losses.md }
  - { rel: related, target: negatives/wins-or-time.md }
---

# Progress estimation

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A receiver can make a scheduling prediction from the messages already received. If a prediction is wrong the choice must still satisfy every local voting condition and leave fallback available. Inferring which benchmark case is running would violate the generality rule.

## Check the assumption

If a timing estimate is wrong, which return conditions still protect agreement?

[When is a report worth more than another vote?](../experiments-recovery.md#part-report-timing)

## Questions to investigate

- [Can a local event release an already eligible row?](../leads/quiet-check.md)
- [Does a pacing rule still recover if useful arrival orders disappear?](../leads/pace-counterfactual.md)
- [How much queue variation can a priority vote tolerate?](../leads/trailer-window.md)
- [Which events can a local checkpoint order?](../leads/callback-order.md)

[All related entries in the concept index](../concepts.md#progress-estimation)

## Counterexamples and limits

- [A higher win count can hide a slower mean](../negatives/wins-or-time.md)

## Submission studies

- [f65a6a47 · Pace inputs by value to vote one message earlier](../submissions/f65a6a47.md) · accepted
- [6bf452f6 · Limit padding to separate successive transmissions](../submissions/6bf452f6.md) · accepted
- [6c890c93 · Separate the release time from the cost per recipient](../submissions/6c890c93.md) · accepted
- [28c427b2 · Move priority from frame length to bounded release work](../submissions/28c427b2.md) · rejected
- [7a2ce48d · Name a provisional roster before all five inputs arrive](../submissions/7a2ce48d.md) · rejected

[All related entries in the concept index](../concepts.md#progress-estimation)

## Papers

- [Efficient Byzantine Reliable Broadcast in the Failure Case](../papers.md#locher-failure) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/locher-failure.md) (2026)
- [Byzantine Consensus in the Random Asynchronous Model](../papers.md#random-asynchrony) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/random-asynchrony.md) (2025)
- [Parameterized Verification of Asynchronous Round-Based Distributed Algorithms via Reduction to Finite-Counter Systems](../papers.md#finite-counter-verification) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finite-counter-verification.md) (2026)
- [Chitu: Avoiding Unnecessary Fallback in Byzantine Consensus](../papers.md#chitu) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/chitu.md) (2025)
- [The Tail at Scale](../papers.md#tail-at-scale) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/tail-at-scale.md) (2013)

[All related entries in the concept index](../concepts.md#progress-estimation)

## Nearby concepts

[Input pacing](../concepts/input-pacing.md) · [Optimistic decisions](../concepts/fast-path.md) · [Timing margin](../concepts/timing-margin.md) · [Order of local events](../concepts/event-order.md) · [Paired comparison](../concepts/paired-comparison.md) · [Performance profile](../concepts/performance-profile.md) · [Prefetch timeliness](../concepts/prefetch-timeliness.md)
