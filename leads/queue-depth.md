---
id: "queue-depth"
title: "Which earlier receipt changes the slowest receiver?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["bosco", "locher-failure", "coded-brb-benchmark"]
submissions: ["ee5b274f-6800-436b-99ba-316be343a101", "bbbde05c-481d-41fa-8fa8-135af85f0e99", "c5810572-b867-4991-94e4-2e43e2faf67b", "597055b7-72f8-431a-ae4d-2a0b818723b5"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/causal-paths.md }
---

# Which earlier receipt changes the slowest receiver?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Measurement design

Two paths with equal communication depth can have different costs. A short row can occupy the handler that would otherwise process the decisive vote.

## What to test

Mark the enqueue and service order at every required receiver. Hold the senders and candidate values fixed, then move one row, one hint and one vote separately. Report how many individual times improve and whether each maximum moves.

## What the evidence must show

Keep the same voting and recovery conditions. Check local and hosted outcomes separately and keep paired comparisons for ties and regressions.

## When to stop

Stop if the apparent saving depends on one favorable tie order or changes the underlying completion condition.

## Related submissions

- [ee5b274f · Let a pending vote go ahead of a short row](../submissions/ee5b274f.md) · rejected
- [bbbde05c · Check row length and roster before waiting](../submissions/bbbde05c.md) · rejected
- [c5810572 · Wait for one more validation before closing two streams](../submissions/c5810572.md) · rejected
- [597055b7 · Close a competing hint stream two values sooner](../submissions/597055b7.md) · accepted

## Research to consult

- [Bosco: One-Step Byzantine Asynchronous Consensus](../papers.md#bosco) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bosco.md) (2008)
- [Efficient Byzantine Reliable Broadcast in the Failure Case](../papers.md#locher-failure) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/locher-failure.md) (2026)
- [From Bracha to Coded MBRB: Benchmarking Byzantine Reliable Broadcast Implementations](../papers.md#coded-brb-benchmark) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/coded-brb-benchmark.md) (2026)

## Concepts

[Message delays](../concepts/communication-depth.md) · [Order of local events](../concepts/event-order.md) · [Hint streams](../concepts/hint-streaming.md) · [Timing margin](../concepts/timing-margin.md) · [Causal paths](../concepts/causal-paths.md)

[Research question register](../data/leads.json)
