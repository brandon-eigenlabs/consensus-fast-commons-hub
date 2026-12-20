---
id: "pace-counterfactual"
title: "Does a pacing rule still recover if useful arrival orders disappear?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["random-asynchrony", "round-rigid-verification", "binding-crusader"]
submissions: ["f65a6a47-6c2f-46d3-b3c3-697a0ceb6dad", "36130759-754c-42e0-83cf-43a33e57792a", "6dcbb17a-6a17-4aef-a532-6782a6b458e7", "3fda565a-9884-4067-b3b6-6eaacb258068"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/fallback.md }
---

# Does a pacing rule still recover if useful arrival orders disappear?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Scheduling test

A progress estimate can often identify when the minimum has probably arrived. A proof that relies on the next helpful order recurring needs a probability law for delivery.

## What to test

Fix proposal bytes and the permitted random choices for paired finite prefixes. Keep the earliest low-ranked advertisement just outside the observer’s decision window in one prefix. Deliver it first in the other. Complete both fairly and compare nominations, local locks, delayed validations and time to recovery. Repeat across receiver positions.

## What the evidence must show

Keep the scheduling estimate out of the evidence for agreement and the probability source for liveness. Derive a fresh progress bound for every allowed schedule if the optimization changes recovery.

## When to stop

Stop if the proof assumes that an enabled link will win a delivery lottery, or a permitted arrival order leaves the recovery path permanently disabled.

## Related submissions

- [f65a6a47 · Pace inputs by value to vote one message earlier](../submissions/f65a6a47.md) · accepted
- [36130759 · Track which side of the receiver a partial sender occupies](../submissions/36130759.md) · rejected
- [6dcbb17a · Prove the four-case scan and combine it with whole-value ranking](../submissions/6dcbb17a.md) · accepted
- [3fda565a · Let the nominator vote with two advertisements outstanding](../submissions/3fda565a.md) · rejected

## Research to consult

- [Byzantine Consensus in the Random Asynchronous Model](../papers.md#random-asynchrony) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/random-asynchrony.md) (2025)
- [Verification of Randomized Consensus Algorithms Under Round-Rigid Adversaries](../papers.md#round-rigid-verification) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/round-rigid-verification.md) (2019)
- [Efficient and Adaptively Secure Asynchronous Binary Agreement via Binding Crusader Agreement](../papers.md#binding-crusader) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/binding-crusader.md) (2022)

## Concepts

[Progress estimation](../concepts/progress-estimation.md) · [Input pacing](../concepts/input-pacing.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Fallback and locks](../concepts/fallback.md)

[Research question register](../data/leads.json)
