---
id: "first-offset"
title: "Can two advertisements stay in the same order under a larger shift?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["sbft", "adaptive-mvba"]
submissions: ["7a2ce48d-9af6-4642-a8a6-3ad90f4511d5", "d197dff8-a48d-47c2-94fe-c5e3a65b17c1", "28602efb-5cf8-4227-88eb-7e34976bbb76", "66b5ac53-2313-4c18-bd79-2cce1374ad2d"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/hint-streaming.md }
---

# Can two advertisements stay in the same order under a larger shift?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Measurement

A one-microsecond gap can reverse at opposite offsets of 501 ns. A larger separation may delay a vote elsewhere.

## What to test

Shift each physical sender, then each link separately. Recheck the order at receivers on both sides of each sender. Compare the worst decision, early vote splits and any change to hint delivery.

## What the evidence must show

Keep every membership and validity check. Use ordinary charged messages and callbacks. Vary visibility without telling the protocol who can see each sender.

## When to stop

Stop if the extra spacing consistently lengthens the limiting queue or moves the reversal to a different pair.

## Related submissions

- [7a2ce48d · Name a provisional roster before all five inputs arrive](../submissions/7a2ce48d.md) · rejected
- [d197dff8 · Keep exact hints while staggering the last batch](../submissions/d197dff8.md) · rejected
- [28602efb · Calm · Name the group before learning its value](../submissions/28602efb.md) · accepted
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted

## Research to consult

- [SBFT: A Scalable and Decentralized Trust Infrastructure](../papers.md#sbft) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/sbft.md) (2019)
- [Optimal Adaptive Multi-Valued Byzantine Agreement](../papers.md#adaptive-mvba) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/adaptive-mvba.md) (2026)

## Concepts

[Order of local events](../concepts/event-order.md) · [Timing margin](../concepts/timing-margin.md) · [Input pacing](../concepts/input-pacing.md) · [Hint streams](../concepts/hint-streaming.md)

[Research question register](../data/leads.json)
