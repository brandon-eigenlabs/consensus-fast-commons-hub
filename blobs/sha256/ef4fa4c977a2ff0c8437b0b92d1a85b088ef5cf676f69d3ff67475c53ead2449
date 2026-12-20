---
id: "discarded-reference"
title: "Repeating a packet may leave a vote unusable"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["rohc-order", "qpack", "informed-marking", "zero-error-side"]
submissions: []
relations:
  - { rel: derives-from, target: predecessors.md }
  - { rel: derives-from, target: predecessors.json }
  - { rel: derives-from, target: context-reading.md }
  - { rel: motivates, target: leads/context-order.md }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/receipt-evidence.md }
---

# Repeating a packet may leave a vote unusable

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A receiver discards an ambiguous vote V, then accepts the hint H that would have resolved it. The sender transmits exactly the same V bytes again.

## Witness

Messages in the model are identified by sender and bytes. The earlier delivery already satisfies the membership test for both sends. Discarding the reference fails on six of the 22 arrival strings in the exercise.

## Scope

Retaining and reconsidering V handles those strings. A distinct, self-contained vote can introduce a new delivery obligation. Neither observation proves a protocol live against arbitrary faulty senders.

## Check the argument

- [When is a short vote usable?](../predecessors.md)
- [Supporting data · predecessors.json](../predecessors.json)
- [The vote arrived. Can the receiver use it?](../context-reading.md)

## What to try next

[Can an earlier or later hint change which value a reference means?](../leads/context-order.md)

## Background

- [RObust Header Compression (ROHC): ROHC over Channels That Can Reorder Packets](../papers.md#rohc-order) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/rohc-order.md) (2006)
- [QPACK: Field Compression for HTTP/3](../papers.md#qpack) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/qpack.md) (2022)
- [The Effect of Packet Loss on Redundancy Elimination in Cellular Wireless Networks](../papers.md#informed-marking) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/informed-marking.md) (2010)
- [On Zero-Error Source Coding With Decoder Side Information](../papers.md#zero-error-side) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/zero-error-side.md) (2003)

## Concepts

[Context synchronization](../concepts/context-synchronization.md) · [Blocked decoding](../concepts/blocked-decoding.md) · [Hint streams](../concepts/hint-streaming.md) · [Deferred votes](../concepts/deferred-vote.md) · [Evidence of receipt](../concepts/receipt-evidence.md)
