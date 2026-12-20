---
id: "collision"
title: "What does a two-byte rank erase?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["hash-ext", "reducer"]
submissions: ["63a94a20-68a8-4fac-abdd-84d3865f2bd7", "aa4d049d-38d3-4573-bdc8-dea51f5007ec", "9dbbeab7-d322-4dcf-9acd-901101604a23"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/rank-ordering.md }
  - { rel: related, target: concepts/external-validity.md }
---

# What does a two-byte rank erase?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Codec test

A rank derived from one varying word can have perfect separation while two coordinated changes cancel. Compact row filters can introduce distinct collisions of their own.

## What to test

Hold the prefix fixed and vary each aligned word, then change two positions together. Round-trip the entire byte string at odd and even lengths and send conflicting prefixes before delivering the full values.

## What the evidence must show

Full-byte equality decides identity. Transmit enough information to invert the first word and preserve an explicit encoding outside the short format.

## When to stop

Stop if one decoded vote or list can change its meaning when the matching hint arrives out of order.

## Related submissions

- [63a94a20 · Leave room for one frame between release times](../submissions/63a94a20.md) · accepted
- [aa4d049d · Rank the whole value and recover its first word](../submissions/aa4d049d.md) · accepted
- [9dbbeab7 · Separate the rank and row filter on structured inputs](../submissions/9dbbeab7.md) · rejected

## Research to consult

- [Efficient Signature-Free Validated Agreement](../papers.md#hash-ext) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/hash-ext.md) (2024)
- [Hash-Based Asynchronous MVBA with Optimal Complexity and Near-Optimal Resilience](../papers.md#reducer) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/reducer.md) (2026)

## Concepts

[Wire encoding](../concepts/wire-encoding.md) · [Proposal ranking](../concepts/rank-ordering.md) · [External validity](../concepts/external-validity.md)

[Research question register](../data/leads.json)
