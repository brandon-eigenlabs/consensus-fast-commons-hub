---
id: "context-synchronization"
title: "Context synchronization"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["rohc-order", "qpack", "informed-marking", "shared-cache"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: predecessors.md }
  - { rel: related, target: submissions/53cca95d.md }
  - { rel: related, target: submissions/a7704e29.md }
  - { rel: related, target: submissions/6e19a967.md }
  - { rel: related, target: submissions/cec3ed03.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/delayed-replica.md }
  - { rel: related, target: concepts/instant-decoding.md }
  - { rel: motivates, target: leads/context-order.md }
  - { rel: motivates, target: leads/usable-vote.md }
  - { rel: motivates, target: leads/restored-index.md }
  - { rel: related, target: negatives/discarded-reference.md }
  - { rel: related, target: negatives/shared-code.md }
---

# Context synchronization

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A sender and receiver must associate a compact reference with the same earlier data. An immutable position in a named stream can preserve that meaning across reordering. For a reusable position, identify which version the sender meant and when it is safe to discard the old one. Count a receipt only for the entries it actually confirms.

## Check the assumption

Does the decoder know which earlier data the voter used? Change the previous hint while leaving the current one in transit.

[When is a short vote usable?](../predecessors.md)

## Questions to investigate

- [Can an earlier or later hint change which value a reference means?](../leads/context-order.md)
- [Which sender benefits from the shortest representation?](../leads/usable-vote.md)
- [What can a receiver use when a restoration overtakes its hint?](../leads/restored-index.md)

## Counterexamples and limits

- [Repeating a packet may leave a vote unusable](../negatives/discarded-reference.md)
- [The most compact uniform code can cost more time](../negatives/shared-code.md)

## Submission studies

- [53cca95d · Send candidate hints before the row is due](../submissions/53cca95d.md) · accepted
- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected

## Papers

- [RObust Header Compression (ROHC): ROHC over Channels That Can Reorder Packets](../papers.md#rohc-order) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/rohc-order.md) (2006)
- [QPACK: Field Compression for HTTP/3](../papers.md#qpack) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/qpack.md) (2022)
- [The Effect of Packet Loss on Redundancy Elimination in Cellular Wireless Networks](../papers.md#informed-marking) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/informed-marking.md) (2010)
- [A Protocol-Independent Technique for Eliminating Redundant Network Traffic](../papers/shared-cache.md) (2000)

## Nearby concepts

[Side information](../concepts/side-information.md) · [Hint streams](../concepts/hint-streaming.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Order of local events](../concepts/event-order.md) · [Blocked decoding](../concepts/blocked-decoding.md) · [Delayed replication](../concepts/delayed-replica.md) · [Instant decoding](../concepts/instant-decoding.md)
