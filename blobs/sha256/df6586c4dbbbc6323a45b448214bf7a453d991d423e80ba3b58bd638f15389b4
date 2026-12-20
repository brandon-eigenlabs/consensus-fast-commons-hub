---
id: "hint-coupling"
title: "Can two faster hint schedules slow each other down?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["enumerative", "finite-lossless", "bandwidth-headroom", "incast-jitter"]
submissions: ["531e11b1-bad0-41b4-888e-9cf5fbbe8d31", "0dc2c432-e6cc-4e7b-8587-ff916a1bfc26", "222424fb-7f20-4ccd-bf33-64762d0ab476", "6e19a967-1e75-42f9-b3dc-4400a8814054", "01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c", "fdc67f8d-b55a-4ccd-8de0-7db47c01f733"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/incast.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/sensitivity-analysis.md }
  - { rel: related, target: negatives/joint-effects.md }
  - { rel: related, target: negatives/wire-experiments.md }
---

# Can two faster hint schedules slow each other down?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Measured interaction in a queue model

Two senders can each improve a paired average in isolation and still compete for enough receiver time to delay the first useful ballot.

## What to test

Run all four combinations on the same suites. Subtract the two individual changes from the combined change. Trace the first queue where the joint arrival order differs. In the 8,000 shuffled suites, changing participant 4’s last two hint batches alone cost 18.99 ns on the weighted score relative to 26a. Changing releases and widths alone had the same displayed means as 26a. Together the changes saved 48.41 ns. The estimated interaction is −67.40 ns. Its source is the split maximum, where the interaction is −337.02 ns before dividing by five.

## What the evidence must show

Keep the actual selected vote bound to an exact value on every path. For the performance claim, also check the actual wire sizes, callbacks and the required last return in the frozen simulator.

## When to stop

Stop if the joint schedule causes more waiting than it saves or different packet boundaries invalidate the estimate.

## Known limitations

- [Discarding a slower change can hide a faster combination](../negatives/joint-effects.md)
- [Two shorter hint schedules can slow each other down](../negatives/wire-experiments.md)

## Related submissions

- [531e11b1 · A second pacing search and a second tie](../submissions/531e11b1.md) · rejected
- [0dc2c432 · A checkpoint and a different use of the empty code](../submissions/0dc2c432.md) · rejected
- [222424fb · When a pacing search predicts a gain and the service reports a tie](../submissions/222424fb.md) · rejected
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [fdc67f8d · Spacing · Make room for an earlier group report](../submissions/fdc67f8d.md) · rejected

## Research to consult

- [Enumerative Source Encoding](../papers.md#enumerative) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/enumerative.md) (1973)
- [Optimal Lossless Data Compression: Non-Asymptotics and Asymptotics](../papers.md#finite-lossless) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finite-lossless.md) (2014)
- [Less Is More: Trading a Little Bandwidth for Ultra-Low Latency in the Data Center](../papers.md#bandwidth-headroom) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bandwidth-headroom.md) (2012)
- [Data Center TCP (DCTCP)](../papers.md#incast-jitter) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/incast-jitter.md) (2010)

## Concepts

[Hint streams](../concepts/hint-streaming.md) · [Paired comparison](../concepts/paired-comparison.md) · [Order of local events](../concepts/event-order.md) · [Timing margin](../concepts/timing-margin.md) · [Wire encoding](../concepts/wire-encoding.md) · [Incast](../concepts/incast.md) · [Queue headroom](../concepts/queue-headroom.md) · [Sensitivity analysis](../concepts/sensitivity-analysis.md)

[Research question register](../data/leads.json)
