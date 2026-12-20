---
id: "callback-order"
title: "Which events can a local checkpoint order?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["chitu", "suredistrib", "random-asynchrony"]
submissions: ["28c427b2-b9e1-4545-a24c-172cd2b4edff", "68086856-ebaf-4beb-9b9d-329c88ee8e4e", "5be852ee-99df-4593-803e-662ae791aff5", "dd0de7e3-4ac4-4216-86cf-81e3707a0e8e"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/progress-estimation.md }
---

# Which events can a local checkpoint order?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Timing test

The order in which a node receives two events can differ from the order in which it processes them. The distinction matters if one of them is meant to end a waiting period.

## What to test

Start with several pending validations, enqueue one authenticated message and then one local callback. Compare a physical self-message against a callback at the same trigger. Record queue insertions, processing order, the chosen proposal and the time of the last honest decision.

## What the evidence must show

A control event may change when a node looks for evidence. It must not contribute a sender to a quorum. Check that recovery still runs if the checkpoint arrives before every useful packet.

## When to stop

Stop if the wait no longer distinguishes which earlier messages have been handled, or requires a primitive to produce output outside its contract.

## Related submissions

- [28c427b2 · Move priority from frame length to bounded release work](../submissions/28c427b2.md) · rejected
- [68086856 · Widen the timing margin before choosing a backup](../submissions/68086856.md) · accepted
- [5be852ee · Let the backup advertisement mark the voting window](../submissions/5be852ee.md) · accepted
- [dd0de7e3 · An empty acknowledgement still needs a value](../submissions/dd0de7e3.md) · accepted

## Research to consult

- [Chitu: Avoiding Unnecessary Fallback in Byzantine Consensus](../papers.md#chitu) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/chitu.md) (2025)
- [SureDistrib: Verifying Almost-Sure Termination of Composite Asynchronous Byzantine Protocols](../papers.md#suredistrib) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/suredistrib.md) (2026)
- [Byzantine Consensus in the Random Asynchronous Model](../papers.md#random-asynchrony) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/random-asynchrony.md) (2025)

## Concepts

[Order of local events](../concepts/event-order.md) · [Input pacing](../concepts/input-pacing.md) · [Timing margin](../concepts/timing-margin.md) · [Progress estimation](../concepts/progress-estimation.md)

[Research question register](../data/leads.json)
