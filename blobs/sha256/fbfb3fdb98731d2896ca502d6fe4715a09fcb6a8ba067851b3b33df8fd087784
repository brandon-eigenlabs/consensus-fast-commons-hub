---
id: "delivery-gap"
title: "Which participant actually sets the time of the last return?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["paired-witness-broadcast", "opt-rbc", "black-marlin", "cost-deciding"]
submissions: ["66b5ac53-2313-4c18-bd79-2cce1374ad2d", "6e19a967-1e75-42f9-b3dc-4400a8814054", "222424fb-7f20-4ccd-bf33-64762d0ab476"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/totality-delay.md }
  - { rel: related, target: concepts/early-stopping.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/paired-comparison.md }
---

# Which participant actually sets the time of the last return?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Measurement and conditional argument

The first honest participant can finish while one remote participant is still processing responses. A three-step broadcast theorem also distinguishes the first delivery from the last.

## What to test

Keep all five honest return times. Measure their range separately from the maximum, then try to remove one causal response in two otherwise compatible histories with different primary values.

## What the evidence must show

Check the proposed shortcut against asynchronous executions and voters who see different primary messages. Merely finishing the first return earlier cannot justify omitting evidence.

## When to stop

Stop if the last return does not improve in a held-out workload or the same recovery state would have to select two distinct values.

## Related submissions

- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [222424fb · When a pacing search predicts a gain and the service reports a tie](../submissions/222424fb.md) · rejected

## Research to consult

- [Optimistic Reliable Broadcast in Three Steps](../papers.md#paired-witness-broadcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paired-witness-broadcast.md) (2026)
- [Optimistic, Signature-Free Reliable Broadcast and Its Applications](../papers.md#opt-rbc) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/opt-rbc.md) (2025)
- [DAG It Off: Latency Prefers No Common Coins](../papers.md#black-marlin) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/black-marlin.md) (2025)
- [Early-Deciding Consensus is Expensive](../papers.md#cost-deciding) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/cost-deciding.md) (2013)

## Concepts

[Totality delay](../concepts/totality-delay.md) · [Early deciding and early stopping](../concepts/early-stopping.md) · [Message delays](../concepts/communication-depth.md) · [Paired comparison](../concepts/paired-comparison.md)

[Research question register](../data/leads.json)
