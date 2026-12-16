---
id: "dispersal"
title: "Information dispersal"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["cachin-tessaro-avid", "hash-ext", "locher-broadcast", "opt-rbc", "reducer", "graded-dispersal", "abel", "ocior", "reed-solomon", "cool", "balanced-brb", "ociorcool", "ocioracool", "coded-brb-benchmark", "message-adversary", "minicast", "minicast-rounds", "elastic-quorums", "dumbo-mvba", "every-bit"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: fragments.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: motivates, target: leads/hint-break-even.md }
  - { rel: motivates, target: leads/coordinate-binding.md }
  - { rel: motivates, target: leads/after-output.md }
  - { rel: related, target: negatives/fragments.md }
---

# Information dispersal

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Send pieces first and retrieve a full value only when needed. The cost calculation must include the checks for consistency, retrieval messages and the sender failures the retrieval rule must tolerate. At 64 bytes the framing overhead alone can erase the gain.

## Check the assumption

Can the receiver reconstruct a value after every faulty sender stops responding?

[What one shared voter can prove about a coded value](../fragments.md)

## Questions to investigate

- [Does a shorter row justify a separate hint?](../leads/hint-break-even.md)
- [How many correct coordinates must two receivers share?](../leads/coordinate-binding.md)
- [Who supplies the missing bytes after a return?](../leads/after-output.md)

## Counterexamples and limits

- [One common coordinate cannot bind a line](../negatives/fragments.md)

## Papers

- [Asynchronous Verifiable Information Dispersal](../papers/cachin-tessaro-avid.md) (2005)
- [Efficient Signature-Free Validated Agreement](../papers/hash-ext.md) (2024)
- [Byzantine Reliable Broadcast with Low Communication and Time Complexity](../papers/locher-broadcast.md) (2025)
- [Optimistic, Signature-Free Reliable Broadcast and Its Applications](../papers/opt-rbc.md) (2025)
- [Hash-Based Asynchronous MVBA with Optimal Complexity and Near-Optimal Resilience](../papers/reducer.md) (2026)

[All related entries in the concept index](../concepts.md#dispersal)

## Nearby concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Wire encoding](../concepts/wire-encoding.md) · [Hint streams](../concepts/hint-streaming.md) · [Erasure coding](../concepts/erasure-coding.md)
