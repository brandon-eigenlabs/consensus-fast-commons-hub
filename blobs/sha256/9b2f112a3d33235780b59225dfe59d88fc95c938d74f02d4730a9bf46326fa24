---
id: "coded-cost"
title: "When does a coded broadcast reduce the last receiver’s delay?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["balanced-brb", "modular-brb", "coded-brb-benchmark", "locher-failure"]
submissions: ["53cca95d-b832-4816-9b57-3e5bf3804b00", "799d28ca-523e-4387-bf27-e2d12882a8ed", "597055b7-72f8-431a-ae4d-2a0b818723b5"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/timing-margin.md }
---

# When does a coded broadcast reduce the last receiver’s delay?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Measurement design

A shorter fragment can cost more than a full proposal if it requires another packet, a recovery request or extra work at the last receiver.

## What to test

Measure full proposals, coded transfers and exact references with equal validation orders. Vary the payload in a separate model and retain the published 64-byte profile for the controlled comparison. Record wire bytes and handler counts through recovery, including failed proposals.

## What the evidence must show

Apply the same validity, fault and delivery requirements to every method. Report full agreement and progress separately from single-source broadcast.

## When to stop

Stop if a broadcast result relies on a weaker delivery guarantee or the additional exchanges erase the gain at the last honest receiver.

## Related submissions

- [53cca95d · Send candidate hints before the row is due](../submissions/53cca95d.md) · accepted
- [799d28ca · Encode unfinished rows in one byte and wait for useful hints](../submissions/799d28ca.md) · rejected
- [597055b7 · Close a competing hint stream two values sooner](../submissions/597055b7.md) · accepted

## Research to consult

- [Balanced Byzantine Reliable Broadcast with Near-Optimal Communication and Improved Computation](../papers.md#balanced-brb) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/balanced-brb.md) (2022)
- [A Modular Approach to Construct Signature-Free BRB Algorithms Under a Message Adversary](../papers.md#modular-brb) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/modular-brb.md) (2023)
- [From Bracha to Coded MBRB: Benchmarking Byzantine Reliable Broadcast Implementations](../papers.md#coded-brb-benchmark) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/coded-brb-benchmark.md) (2026)
- [Efficient Byzantine Reliable Broadcast in the Failure Case](../papers.md#locher-failure) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/locher-failure.md) (2026)

## Concepts

[Erasure coding](../concepts/erasure-coding.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Wire encoding](../concepts/wire-encoding.md) · [Timing margin](../concepts/timing-margin.md)

[Research question register](../data/leads.json)
