---
id: "input-pacing"
title: "Input pacing"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["random-asynchrony", "prioritized", "bandwidth-headroom", "pacing-synchronization", "fastpass"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: opening.md }
  - { rel: related, target: submissions/f65a6a47.md }
  - { rel: related, target: submissions/6bf452f6.md }
  - { rel: related, target: submissions/113c5b72.md }
  - { rel: related, target: submissions/6c890c93.md }
  - { rel: related, target: submissions/eebb8312.md }
  - { rel: related, target: submissions/28c427b2.md }
  - { rel: related, target: submissions/7a2ce48d.md }
  - { rel: related, target: submissions/63a94a20.md }
  - { rel: related, target: submissions/c5b58667.md }
  - { rel: related, target: submissions/1ced3b11.md }
  - { rel: related, target: submissions/30ffccc4.md }
  - { rel: related, target: submissions/663430bd.md }
  - { rel: related, target: submissions/36130759.md }
  - { rel: related, target: submissions/aa4d049d.md }
  - { rel: related, target: submissions/335c70d0.md }
  - { rel: related, target: submissions/6dcbb17a.md }
  - { rel: related, target: submissions/ee64fa09.md }
  - { rel: related, target: submissions/68086856.md }
  - { rel: related, target: submissions/5be852ee.md }
  - { rel: related, target: submissions/621a7454.md }
  - { rel: related, target: submissions/dd0de7e3.md }
  - { rel: related, target: submissions/218e05be.md }
  - { rel: related, target: submissions/14cb3cd2.md }
  - { rel: related, target: submissions/66b5ac53.md }
  - { rel: related, target: submissions/d63ef864.md }
  - { rel: related, target: submissions/7922cfab.md }
  - { rel: related, target: submissions/1bc7fde5.md }
  - { rel: related, target: submissions/214b77e5.md }
  - { rel: related, target: submissions/6a1f3ca7.md }
  - { rel: related, target: submissions/b77fe264.md }
  - { rel: related, target: submissions/222424fb.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/418b1908.md }
  - { rel: related, target: submissions/d956fac3.md }
  - { rel: related, target: submissions/fdc67f8d.md }
  - { rel: related, target: submissions/719dabb7.md }
  - { rel: related, target: submissions/22cacd0e.md }
  - { rel: related, target: submissions/1b5fb1be.md }
  - { rel: related, target: submissions/a7915086.md }
  - { rel: related, target: submissions/515e2a05.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/rank-ordering.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/sensitivity-analysis.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/preemption-lag.md }
  - { rel: motivates, target: leads/quiet-check.md }
  - { rel: motivates, target: leads/pace-counterfactual.md }
  - { rel: motivates, target: leads/trailer-window.md }
  - { rel: motivates, target: leads/callback-order.md }
  - { rel: motivates, target: leads/priority-coverage.md }
  - { rel: motivates, target: leads/first-offset.md }
  - { rel: motivates, target: leads/last-hint.md }
  - { rel: motivates, target: leads/useful-traffic.md }
  - { rel: motivates, target: leads/launch-margin.md }
  - { rel: motivates, target: leads/sensitivity-mixture.md }
  - { rel: motivates, target: leads/callback-crossover.md }
  - { rel: related, target: negatives/spacing-cost.md }
  - { rel: related, target: negatives/larger-gap.md }
  - { rel: related, target: negatives/timing-reversal.md }
---

# Input pacing

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A sender can separate announcements by varying release work and frame length. Release work affects every destination, while a longer message also consumes service at each copy. Count both the delay and extra queue occupancy.

## Check the assumption

Which ordering changes if an announcement is delivered to fewer peers?

[How two nanoseconds can change a vote](../opening.md)

## Questions to investigate

- [Can a local event release an already eligible row?](../leads/quiet-check.md)
- [Does a pacing rule still recover if useful arrival orders disappear?](../leads/pace-counterfactual.md)
- [How much queue variation can a priority vote tolerate?](../leads/trailer-window.md)
- [Which events can a local checkpoint order?](../leads/callback-order.md)

[All related entries in the concept index](../concepts.md#input-pacing)

## Counterexamples and limits

- [A helpful wait at one receiver hurts another](../negatives/spacing-cost.md)
- [A wider checkpoint margin can still miss the horizon more often](../negatives/larger-gap.md)
- [More early finishes can still raise the worst time](../negatives/timing-reversal.md)

## Submission studies

- [f65a6a47 · Pace inputs by value to vote one message earlier](../submissions/f65a6a47.md) · accepted
- [6bf452f6 · Limit padding to separate successive transmissions](../submissions/6bf452f6.md) · accepted
- [113c5b72 · Add a third family of short reports](../submissions/113c5b72.md) · rejected
- [6c890c93 · Separate the release time from the cost per recipient](../submissions/6c890c93.md) · accepted
- [eebb8312 · Make room for the remaining votes](../submissions/eebb8312.md) · accepted

[All related entries in the concept index](../concepts.md#input-pacing)

## Papers

- [Byzantine Consensus in the Random Asynchronous Model](../papers.md#random-asynchrony) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/random-asynchrony.md) (2025)
- [Prioritized-MVBA: A New Approach to Design an Optimal Asynchronous Byzantine Agreement Protocol](../papers.md#prioritized) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/prioritized.md) (2024)
- [Less Is More: Trading a Little Bandwidth for Ultra-Low Latency in the Data Center](../papers.md#bandwidth-headroom) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bandwidth-headroom.md) (2012)
- [Understanding the Performance of TCP Pacing](../papers.md#pacing-synchronization) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/pacing-synchronization.md) (2000)
- [Fastpass: A Centralized “Zero-Queue” Datacenter Network](../papers/fastpass.md) (2014)

## Nearby concepts

[Progress estimation](../concepts/progress-estimation.md) · [Proposal ranking](../concepts/rank-ordering.md) · [Timing margin](../concepts/timing-margin.md) · [Order of local events](../concepts/event-order.md) · [Sensitivity analysis](../concepts/sensitivity-analysis.md) · [Queue headroom](../concepts/queue-headroom.md) · [Preemption lag](../concepts/preemption-lag.md)
