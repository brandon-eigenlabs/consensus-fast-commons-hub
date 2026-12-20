---
id: "blocked-decoding"
title: "Blocked decoding"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["qpack", "informed-marking", "instantaneous-coding", "burst-recovery", "instant-decode"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: context-reading.md }
  - { rel: related, target: submissions/53cca95d.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/cec3ed03.md }
  - { rel: related, target: submissions/62127452.md }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/delayed-replica.md }
  - { rel: related, target: concepts/instant-decoding.md }
  - { rel: motivates, target: leads/context-order.md }
  - { rel: motivates, target: leads/usable-vote.md }
  - { rel: motivates, target: leads/packet-order.md }
  - { rel: motivates, target: leads/restored-index.md }
  - { rel: related, target: negatives/service-order.md }
  - { rel: related, target: negatives/discarded-reference.md }
  - { rel: related, target: negatives/shared-code.md }
---

# Blocked decoding

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

An intact packet can arrive while the receiver still lacks the information required to interpret it. Record the time of arrival and the first time a unique interpretation becomes possible. An independent later message may resolve the vote while the original packet is still waiting. Validation and eligibility to count a vote remain separate checks.

## Check the assumption

What can the receiver do while a hint is missing, and which later messages still have to arrive?

[The vote arrived. Can the receiver use it?](../context-reading.md)

## Questions to investigate

- [Can an earlier or later hint change which value a reference means?](../leads/context-order.md)
- [Which sender benefits from the shortest representation?](../leads/usable-vote.md)
- [When can a shorter vote delay agreement?](../leads/packet-order.md)
- [What can a receiver use when a restoration overtakes its hint?](../leads/restored-index.md)

## Counterexamples and limits

- [Shortening a vote can delay the required acknowledgment](../negatives/service-order.md)
- [Repeating a packet may leave a vote unusable](../negatives/discarded-reference.md)
- [The most compact uniform code can cost more time](../negatives/shared-code.md)

## Submission studies

- [53cca95d · Send candidate hints before the row is due](../submissions/53cca95d.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected
- [62127452 · Test the empty own vote at both backup senders](../submissions/62127452.md) · rejected

## Papers

- [QPACK: Field Compression for HTTP/3](../papers.md#qpack) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/qpack.md) (2022)
- [The Effect of Packet Loss on Redundancy Elimination in Cellular Wireless Networks](../papers.md#informed-marking) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/informed-marking.md) (2010)
- [Zero-Delay and Causal Single-User and Multi-User Lossy Source Coding with Decoder Side Information](../papers.md#instantaneous-coding) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/instantaneous-coding.md) (2014)
- [Zero-Delay Sequential Transmission of Markov Sources Over Burst Erasure Channels](../papers.md#burst-recovery) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/burst-recovery.md) (2014)
- [On Throughput and Decoding Delay Performance of Instantly Decodable Network Coding](../papers/instant-decode.md) (2013)

## Nearby concepts

[Context synchronization](../concepts/context-synchronization.md) · [Confusability](../concepts/confusability.md) · [Causal paths](../concepts/causal-paths.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Deferred votes](../concepts/deferred-vote.md) · [Order of local events](../concepts/event-order.md) · [Delayed replication](../concepts/delayed-replica.md) · [Instant decoding](../concepts/instant-decoding.md)
