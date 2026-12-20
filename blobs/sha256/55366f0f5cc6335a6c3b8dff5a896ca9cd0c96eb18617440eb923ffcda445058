---
id: "concentration"
title: "When does concentrating the short role help?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["quorum-load", "masking-load", "byzantine-quorums"]
submissions: ["14cb3cd2-b83b-4e1a-b95e-8469b41c6b78", "28602efb-5cf8-4227-88eb-7e34976bbb76", "48487466-8549-431c-8c95-8b2c1e4b5304"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/quorum-load.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/wire-encoding.md }
---

# When does concentrating the short role help?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Measurement

The last receiver may spend more time waiting for a long row than sending its own short one. Its frequency of membership alone does not reveal which delay dominates.

## What to test

Use the same family sizes and rotate the designated reporter with an agreed public permutation. Measure the largest inclusion probability, per-sender bytes, queue completion and maximum decision time separately. Compare fixed roles and rotated roles on the same synthetic samples.

## What the evidence must show

Use a common permutation known before any messages. Preserve authentication, role agreement, the fallback path and the original failure budget.

## When to stop

Stop if the change improves only average load while consistently delaying the last decision.

## Related submissions

- [14cb3cd2 · Let two receivers cover the delay before a local checkpoint](../submissions/14cb3cd2.md) · accepted
- [28602efb · Calm · Name the group before learning its value](../submissions/28602efb.md) · accepted
- [48487466 · Let two reporters omit the group number](../submissions/48487466.md) · accepted

## Research to consult

- [The Load, Capacity, and Availability of Quorum Systems](../papers.md#quorum-load) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/quorum-load.md) (1998)
- [The Load and Availability of Byzantine Quorum Systems](../papers.md#masking-load) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/masking-load.md) (2000)
- [Byzantine Quorum Systems](../papers.md#byzantine-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/byzantine-quorums.md) (1998)

## Concepts

[Quorum load](../concepts/quorum-load.md) · [Quorum families](../concepts/quorum-families.md) · [Order of local events](../concepts/event-order.md) · [Wire encoding](../concepts/wire-encoding.md)

[Research question register](../data/leads.json)
