---
id: "two-early-rows"
title: "Is one early report more useful than two?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["kudzu", "fast-tendermint"]
submissions: ["3f2d46fd-41f6-42ed-98fc-6ac88bb94727", "fb797c53-a5ef-4f91-bfda-315629822e56", "531e11b1-bad0-41b4-888e-9cf5fbbe8d31", "66b5ac53-2313-4c18-bd79-2cce1374ad2d", "b5dd9db7-f8e9-4a04-81da-9422fb9a6997"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/event-order.md }
---

# Is one early report more useful than two?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Paired controls

A compact report after one advertisement may serve several rosters. A later report after two advertisements may attach to only one. A sender-position cutoff can suppress both.

## What to test

Hold the advertisement releases fixed. Disable one of the two report options at a time. Track which replacement vote is received before the last required acknowledgment.

## What the evidence must show

Preserve the ordinary evidence rules and the ability to progress if the preferred replacement vote never becomes available.

## When to stop

Stop if a supposed gain assumes that omitted reports can still serve as evidence or depends on predicting a private workload.

## Related submissions

- [3f2d46fd · Let the last two participants report early](../submissions/3f2d46fd.md) · rejected
- [fb797c53 · Give one empty message to a vote and another to a stub](../submissions/fb797c53.md) · rejected
- [531e11b1 · A second pacing search and a second tie](../submissions/531e11b1.md) · rejected
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted

## Research to consult

- [Kudzu: Fast and Simple High-Throughput BFT](../papers.md#kudzu) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/kudzu.md) (2025)
- [Fast Tendermint: Speeding Up a Foundational Consensus Protocol](../papers.md#fast-tendermint) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-tendermint.md) (2026)

## Concepts

[Quorum families](../concepts/quorum-families.md) · [Timing margin](../concepts/timing-margin.md) · [Paired comparison](../concepts/paired-comparison.md) · [Order of local events](../concepts/event-order.md)

[Research question register](../data/leads.json)
