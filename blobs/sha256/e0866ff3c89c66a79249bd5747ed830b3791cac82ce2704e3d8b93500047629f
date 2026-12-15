---
id: "hint-coupling"
title: "Can two faster hint schedules slow each other down?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["enumerative", "finite-lossless"]
submissions: ["531e11b1-bad0-41b4-888e-9cf5fbbe8d31", "0dc2c432-e6cc-4e7b-8587-ff916a1bfc26", "222424fb-7f20-4ccd-bf33-64762d0ab476", "6e19a967-1e75-42f9-b3dc-4400a8814054"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: negatives/wire-experiments.md }
---

# Can two faster hint schedules slow each other down?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Measured interaction in a queue model

Two senders can each improve a paired average in isolation and still compete for enough receiver time to delay the first useful ballot.

## What to test

Run all four combinations on the same suites. Subtract the two individual changes from the combined change. Trace the first queue where the joint arrival order differs.

## What the evidence must show

Keep the actual selected vote bound to an exact value on every path. For the performance claim, also check the actual wire sizes, callbacks and the required last return in the frozen simulator.

## When to stop

Stop if the joint schedule causes more waiting than it saves or different packet boundaries invalidate the estimate.

## Known limitations

- [Two shorter hint schedules can slow each other down](../negatives/wire-experiments.md)

## Related submissions

- [531e11b1 · A second pacing search and a second tie](../submissions/531e11b1.md) · rejected
- [0dc2c432 · A checkpoint and a different use of the empty code](../submissions/0dc2c432.md) · rejected
- [222424fb · When a pacing search predicts a gain and the service reports a tie](../submissions/222424fb.md) · rejected
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected

## Research to consult

- [Enumerative Source Encoding](../papers/enumerative.md) (1973)
- [Optimal Lossless Data Compression: Non-Asymptotics and Asymptotics](../papers/finite-lossless.md) (2014)

## Concepts

[Hint streams](../concepts/hint-streaming.md) · [Paired comparison](../concepts/paired-comparison.md) · [Order of local events](../concepts/event-order.md) · [Timing margin](../concepts/timing-margin.md) · [Wire encoding](../concepts/wire-encoding.md)

[Research question register](../data/leads.json)
