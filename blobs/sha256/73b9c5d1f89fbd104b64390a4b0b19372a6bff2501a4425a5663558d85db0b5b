---
id: "launch-margin"
title: "Which order changes actually move the last decision?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["lamport-bounds", "common-case"]
submissions: ["b5dd9db7-f8e9-4a04-81da-9422fb9a6997", "0dc2c432-e6cc-4e7b-8587-ff916a1bfc26", "531e11b1-bad0-41b4-888e-9cf5fbbe8d31"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: negatives/timing-reversal.md }
---

# Which order changes actually move the last decision?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Tested in a local model

Two schedules can differ on thousands of arrivals and tie on every maximum in a behavior. A local ordering rule can help even when the larger message is on the winning path.

## What to test

Keep validation orders paired. First move the initial sharing launches. Then change the two ordinary advertisement widths. Count which queues cross a checkpoint and which executions set a new maximum. Sweep the interior of the timing intervals as well as the corners.

## What the evidence must show

All choices must be local. Agreement and eventual progress must hold if every preferred order is reversed. Include the extra cost of any charged operation and count the effect on both send and receive queues.

## When to stop

Stop if the gain requires identifying an evaluation case or a timing observation is doing the work of a missing certificate.

## Known limitations

- [More early finishes can still raise the worst time](../negatives/timing-reversal.md)

## Related submissions

- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted
- [0dc2c432 · A checkpoint and a different use of the empty code](../submissions/0dc2c432.md) · rejected
- [531e11b1 · A second pacing search and a second tie](../submissions/531e11b1.md) · rejected

## Research to consult

- [Lower Bounds on Consensus](../papers.md#lamport-bounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/lamport-bounds.md) (2000)
- [Byzantine Consensus in the Common Case](../papers.md#common-case) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/common-case.md) (2019)

## Concepts

[Timing margin](../concepts/timing-margin.md) · [Paired comparison](../concepts/paired-comparison.md) · [Order of local events](../concepts/event-order.md) · [Input pacing](../concepts/input-pacing.md) · [Causal paths](../concepts/causal-paths.md) · [Sampling risk](../concepts/sampling-risk.md)

[Research question register](../data/leads.json)
