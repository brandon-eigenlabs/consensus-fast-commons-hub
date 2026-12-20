---
id: "paired-tail"
title: "When does a lower mean hide more slow cases?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["cost-deciding", "near-stopping"]
submissions: ["5acab2a0-2cad-4bf6-a136-4f20b17ef478", "b77fe264-6798-490c-ae9a-d60149766ac3", "66b5ac53-2313-4c18-bd79-2cce1374ad2d"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/early-stopping.md }
---

# When does a lower mean hide more slow cases?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Reproducible experiment

The last execution in a group determines its cost. Moving a hint batch can relieve a long delay in a few suites and delay many other suites slightly.

## What to test

Run each pair on shared input streams. Count wins and losses at several thresholds and identify which class sets the change. Repeat on a second sample before deciding.

## What the evidence must show

Compute both aggregate scores before subtraction. Preserve the official weights and separate official scores from model estimates.

## When to stop

Stop if the measured benefit disappears across samples, or it depends on an unsupported approximation in the queue model.

## Related submissions

- [5acab2a0 · Nominate early enough to reuse a short vote](../submissions/5acab2a0.md) · rejected
- [b77fe264 · Keep listening for one last useful hint at sender 3](../submissions/b77fe264.md) · rejected
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted

## Research to consult

- [Early-Deciding Consensus is Expensive](../papers.md#cost-deciding) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/cost-deciding.md) (2013)
- [Near-Optimal Early Stopping with Optimal Communication](../papers.md#near-stopping) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/near-stopping.md) (2026)

## Concepts

[Paired comparison](../concepts/paired-comparison.md) · [Order of local events](../concepts/event-order.md) · [Timing margin](../concepts/timing-margin.md) · [Early deciding and early stopping](../concepts/early-stopping.md)

[Research question register](../data/leads.json)
