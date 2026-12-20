---
id: "usable-vote"
title: "Which sender benefits from the shortest representation?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["qpack", "instantaneous-coding", "burst-recovery", "informed-marking"]
submissions: ["cec3ed03-fe73-40a7-b2cf-f38f0c55750f", "62127452-f43a-4ced-ab2b-e6d071ab7f92", "4629e43b-63c0-4669-bf3b-9926b899825b", "6e19a967-1e75-42f9-b3dc-4400a8814054"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: negatives/shared-code.md }
---

# Which sender benefits from the shortest representation?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Paired experiment

Making one message shorter can help a different receiver, leave a reference waiting for the same entry or increase the length of another message. The time when the vote becomes usable can differ from its arrival time.

## What to test

For each sender, compare the same openings under unchanged encoding, a reversible opcode exchange and an independently decodable vote. Hold the mark fixed. Repeat with the mark changed at the same width. Log the previous entry, vote, restore and acknowledgment at every receiver. Recompute the maximum after each change.

## What the evidence must show

Show that every displaced opcode still has an inverse chosen from authenticated information. State exactly which variant changes the need for earlier context. Compare transmitted bytes, installation times, first usable votes and last returns separately, including losses as well as gains.

## When to stop

Stop if the apparent saving relies on a noninvertible code, counts an unresolved vote, changes two variables without controls or measures only a sender’s upload completion.

## Known limitations

- [The most compact uniform code can cost more time](../negatives/shared-code.md)

## Related submissions

- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected
- [62127452 · Test the empty own vote at both backup senders](../submissions/62127452.md) · rejected
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected

## Research to consult

- [QPACK: Field Compression for HTTP/3](../papers.md#qpack) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/qpack.md) (2022)
- [Zero-Delay and Causal Single-User and Multi-User Lossy Source Coding with Decoder Side Information](../papers.md#instantaneous-coding) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/instantaneous-coding.md) (2014)
- [Zero-Delay Sequential Transmission of Markov Sources Over Burst Erasure Channels](../papers.md#burst-recovery) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/burst-recovery.md) (2014)
- [The Effect of Packet Loss on Redundancy Elimination in Cellular Wireless Networks](../papers.md#informed-marking) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/informed-marking.md) (2010)

## Concepts

[Blocked decoding](../concepts/blocked-decoding.md) · [Context synchronization](../concepts/context-synchronization.md) · [Wire encoding](../concepts/wire-encoding.md) · [Paired comparison](../concepts/paired-comparison.md) · [Order of local events](../concepts/event-order.md) · [What an acknowledgment confirms](../concepts/ack-binding.md)

[Research question register](../data/leads.json)
