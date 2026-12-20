---
id: "packet-order"
title: "When can a shorter vote delay agreement?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["list-schedules", "tail-at-scale", "sequence", "qpack"]
submissions: ["cec3ed03-fe73-40a7-b2cf-f38f0c55750f", "42bb3623-0ead-41f8-bd32-4a9987f2c884", "505094bd-b3fb-4253-8398-f8b06f015c7c", "01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: negatives/service-order.md }
---

# When can a shorter vote delay agreement?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Queue experiment

A backup can save one byte by using its sender identity to distinguish opcodes. Saving that byte can let its frame reach the receiver ahead of a packet needed to decide.

## What to test

Replay two sender policies on the same workload. Log the first receiver whose callback order differs. Track the required reply to its position in the queue, its effect on the last node, and the corresponding behavior maximum. Check the nearby case where only the order of two releases changes.

## What the evidence must show

Round-trip every payload for each source, including a message displaced from a short code. Prove the authenticated identity used to select the inverse agrees with the sending identity. Consensus must tolerate every admissible order.

## When to stop

Stop if decoding needs a timing assumption, the receiver cannot tell which sender chose the opcode, or changing widths also changes the evidence needed for the decision.

## Known limitations

- [Shortening a vote can delay the required acknowledgment](../negatives/service-order.md)

## Related submissions

- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected
- [42bb3623 · Packed · Shorten whole references at three backups](../submissions/42bb3623.md) · rejected
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted

## Research to consult

- [Bounds for Certain Multiprocessing Anomalies](../papers.md#list-schedules) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/list-schedules.md) (1966)
- [The Tail at Scale](../papers.md#tail-at-scale) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/tail-at-scale.md) (2013)
- [A Little Knowledge Goes a Long Way: Knowledge-Based Derivations and Correctness Proofs for a Family of Protocols](../papers.md#sequence) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/sequence.md) (1992)
- [QPACK: Field Compression for HTTP/3](../papers.md#qpack) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/qpack.md) (2022)

## Concepts

[Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Order of local events](../concepts/event-order.md) · [Timing margin](../concepts/timing-margin.md) · [Wire encoding](../concepts/wire-encoding.md) · [Blocked decoding](../concepts/blocked-decoding.md) · [Evidence of receipt](../concepts/receipt-evidence.md)

[Research question register](../data/leads.json)
