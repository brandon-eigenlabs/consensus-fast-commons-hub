---
id: "last-hint"
title: "Can another batch speed up the last vote?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["message-adversary", "index-coding", "sbft"]
submissions: ["7922cfab-29bf-4779-8b3d-b86820dc9583", "14cb3cd2-b83b-4e1a-b95e-8469b41c6b78", "66b5ac53-2313-4c18-bd79-2cce1374ad2d", "621a7454-7876-466d-a251-bad1b9112f95"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/side-information.md }
---

# Can another batch speed up the last vote?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Experiment

A fourth hint batch can lift coverage while adding an event at every recipient. Which effect changes the fifth acknowledgment depends on the reserve’s position and the order of its uploads.

## What to test

Change reserve and batch count independently. Replay a pair that is missing the primary and first backup. Log the last reference resolved and the time of the next receive handler at every honest participant.

## What the evidence must show

Use ordinary local inputs for the choice. Model a remote participant that never sends and one that sends only to some recipients.

## When to stop

Stop if additional coverage always arrives too late to help, or the limiting handler moves later even in the successful cases.

## Related submissions

- [7922cfab · Move the reserve to 4 and let 6 send four hint batches](../submissions/7922cfab.md) · rejected
- [14cb3cd2 · Let two receivers cover the delay before a local checkpoint](../submissions/14cb3cd2.md) · accepted
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [621a7454 · Redistribute early hints away from the last vote](../submissions/621a7454.md) · rejected

## Research to consult

- [Near-Optimal Communication Byzantine Reliable Broadcast Under a Message Adversary](../papers.md#message-adversary) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/message-adversary.md) (2025)
- [Index Coding With Side Information](../papers.md#index-coding) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/index-coding.md) (2011)
- [SBFT: A Scalable and Decentralized Trust Infrastructure](../papers.md#sbft) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/sbft.md) (2019)

## Concepts

[Input pacing](../concepts/input-pacing.md) · [Order of local events](../concepts/event-order.md) · [Hint streams](../concepts/hint-streaming.md) · [Side information](../concepts/side-information.md)

[Research question register](../data/leads.json)
