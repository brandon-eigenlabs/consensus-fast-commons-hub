---
id: "sampling-guard"
title: "Can a sample guide timing without weakening the agreement test?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["probabilistic-quorums", "scalable-brb", "dynamic-brb"]
submissions: ["66b5ac53-2313-4c18-bd79-2cce1374ad2d", "222424fb-7f20-4ccd-bf33-64762d0ab476"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/quorum-intersection.md }
---

# Can a sample guide timing without weakening the agreement test?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Design proposal

A random ordering can reduce redundant transmissions, while a sampled quorum alone may miss all the honest witnesses of a conflicting decision.

## What to test

Use a sample to select which hints go first. Keep the exact certificate check. Enumerate every possible backing set and rerun with the sampled participants silent until recovery.

## What the evidence must show

The scheduler cannot invalidate eventual progress or weaken the local decision guard. Include an execution where every sampled participant is unhelpful.

## When to stop

Stop if the protocol needs a sampling success event for safety or there is no bound on progress for a permitted schedule.

## Related submissions

- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [222424fb · When a pacing search predicts a gain and the service reports a tie](../submissions/222424fb.md) · rejected

## Research to consult

- [Probabilistic Quorum Systems](../papers.md#probabilistic-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/probabilistic-quorums.md) (2001)
- [Scalable Byzantine Reliable Broadcast](../papers.md#scalable-brb) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/scalable-brb.md) (2019)
- [Dynamic Probabilistic Reliable Broadcast](../papers.md#dynamic-brb) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/dynamic-brb.md) (2025)

## Concepts

[Sampling risk](../concepts/sampling-risk.md) · [Hint streams](../concepts/hint-streaming.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Quorum intersection](../concepts/quorum-intersection.md)

[Research question register](../data/leads.json)
