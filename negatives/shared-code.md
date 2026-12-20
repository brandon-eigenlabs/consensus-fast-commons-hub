---
id: "shared-code"
title: "The most compact uniform code can cost more time"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["qpack", "instantaneous-coding", "burst-recovery", "informed-marking"]
submissions: []
relations:
  - { rel: derives-from, target: predecessors.md }
  - { rel: derives-from, target: predecessors.json }
  - { rel: derives-from, target: coordinates.md }
  - { rel: motivates, target: leads/usable-vote.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/ack-binding.md }
---

# The most compact uniform code can cost more time

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Three senders have identical two-bit value choices. Their hints become available at times 1, 2 and 4. Can the same assignment of labels minimize total decoding time?

## Witness

In the four-value exercise the best uniform assignment costs at least 24 time units over twelve trials. Assigning a code by authenticated source reduces the total to 21. A unique empty label can resolve a vote without the missing hint.

## Scope

The costs assume a known arrival time for each sender and charge even for an empty packet. They omit shared framing and queue delays. A later hint can change the best choice.

## Check the argument

- [When is a short vote usable?](../predecessors.md)
- [Supporting data · predecessors.json](../predecessors.json)
- [Which sender actually voted for x?](../coordinates.md)

## What to try next

[Which sender benefits from the shortest representation?](../leads/usable-vote.md)

## Background

- [QPACK: Field Compression for HTTP/3](../papers.md#qpack) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/qpack.md) (2022)
- [Zero-Delay and Causal Single-User and Multi-User Lossy Source Coding with Decoder Side Information](../papers.md#instantaneous-coding) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/instantaneous-coding.md) (2014)
- [Zero-Delay Sequential Transmission of Markov Sources Over Burst Erasure Channels](../papers.md#burst-recovery) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/burst-recovery.md) (2014)
- [The Effect of Packet Loss on Redundancy Elimination in Cellular Wireless Networks](../papers.md#informed-marking) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/informed-marking.md) (2010)

## Concepts

[Blocked decoding](../concepts/blocked-decoding.md) · [Context synchronization](../concepts/context-synchronization.md) · [Wire encoding](../concepts/wire-encoding.md) · [Paired comparison](../concepts/paired-comparison.md) · [Order of local events](../concepts/event-order.md) · [What an acknowledgment confirms](../concepts/ack-binding.md)
