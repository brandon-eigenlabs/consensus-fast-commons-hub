---
id: "service-order"
title: "Shortening a vote can delay the required acknowledgment"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["list-schedules", "tail-at-scale", "sequence", "qpack"]
submissions: []
relations:
  - { rel: derives-from, target: tolerance.md }
  - { rel: derives-from, target: tolerance.json }
  - { rel: derives-from, target: queue-reading.md }
  - { rel: motivates, target: leads/packet-order.md }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/receipt-evidence.md }
---

# Shortening a vote can delay the required acknowledgment

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A primary needs a vote from 5. On equal transmission times the model gives the lower sender number priority. The frame from 3 initially takes an extra byte.

## Witness

Removing that byte saves 80 ns for 3 but moves its callback ahead of 5. The acknowledgment is released 40,000 ns later, adding 6,944 ns to the weighted score on this one trial.

## Scope

The tie order and the available commitments matter. This is one measured history in a synthetic queue model. A different scheduler may not put 3 first.

## Check the argument

- [Which vote would you make one byte shorter?](../tolerance.md)
- [Supporting data · tolerance.json](../tolerance.json)
- [Does saving a byte save time?](../queue-reading.md)

## What to try next

[When can a shorter vote delay agreement?](../leads/packet-order.md)

## Background

- [Bounds for Certain Multiprocessing Anomalies](../papers.md#list-schedules) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/list-schedules.md) (1966)
- [The Tail at Scale](../papers.md#tail-at-scale) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/tail-at-scale.md) (2013)
- [A Little Knowledge Goes a Long Way: Knowledge-Based Derivations and Correctness Proofs for a Family of Protocols](../papers.md#sequence) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/sequence.md) (1992)
- [QPACK: Field Compression for HTTP/3](../papers.md#qpack) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/qpack.md) (2022)

## Concepts

[Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Order of local events](../concepts/event-order.md) · [Timing margin](../concepts/timing-margin.md) · [Wire encoding](../concepts/wire-encoding.md) · [Blocked decoding](../concepts/blocked-decoding.md) · [Evidence of receipt](../concepts/receipt-evidence.md)
