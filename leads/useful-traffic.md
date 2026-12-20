---
id: "useful-traffic"
title: "Which contested votes are worth delaying?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["lifeline", "mbrb-steps"]
submissions: ["1bc7fde5-3ce1-4987-b105-33262339bf55", "214b77e5-5b91-417b-92f5-fd83c47381df", "6a1f3ca7-b064-47ed-b023-92e7c18abe93", "66b5ac53-2313-4c18-bd79-2cce1374ad2d"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/network-assumptions.md }
---

# Which contested votes are worth delaying?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Reproducible experiment

A backup sees a competing proposal followed by the primary. If its own vote will be useful, a delay may be costly. If its vote will not match, another receiver could use that time.

## What to test

Keep the preference and certificates fixed. Compare the delay separately and jointly with mixed reports. Then change local arrival times enough to reverse the first two usable proposals.

## What the evidence must show

Use only the sender’s own current state. Charge every additional request. The choice and all quorum checks must remain safe without a timing assumption.

## When to stop

Stop if the queue before the fifth matching report grows in the upper tail, or the apparent advantage depends on knowing who is faulty.

## Related submissions

- [1bc7fde5 · Update three completion estimates as each message arrives](../submissions/1bc7fde5.md) · rejected
- [214b77e5 · Vote and row thresholds ask different questions](../submissions/214b77e5.md) · rejected
- [6a1f3ca7 · Shorten the upper end of the wire-padding curve](../submissions/6a1f3ca7.md) · rejected
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted

## Research to consult

- [Lifeline: Optimal Validated Byzantine Agreement Under Minimal Synchrony](../papers.md#lifeline) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/lifeline.md) (2026)
- [Asynchronous Byzantine Reliable Broadcast With a Message Adversary](../papers.md#mbrb-steps) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/mbrb-steps.md) (2022)

## Concepts

[Input pacing](../concepts/input-pacing.md) · [Paired comparison](../concepts/paired-comparison.md) · [Order of local events](../concepts/event-order.md) · [Network assumptions](../concepts/network-assumptions.md)

[Research question register](../data/leads.json)
