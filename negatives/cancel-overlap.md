---
id: "cancel-overlap"
title: "Four cancellation requests can coexist with five endorsements"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["simple-it", "signature-free-simplex"]
submissions: []
report-sections: ["derives-from experiments-recovery.md#part-witnesses", "derives-from COMMONS.md#file-witnesses.json"]
relations:
  - { rel: derives-from, target: experiments-recovery.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/cancel-relay.md }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/recovery-evidence.md }
---

# Four cancellation requests can coexist with five endorsements

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Preventing honest participants from both endorsing and requesting cancellation cannot by itself separate these two thresholds.

## Witness

Make 5 and 6 faulty. Participants 0, 1, 2, 5 and 6 endorse x while 3, 4, 5 and 6 request cancellation. Every honest identity chooses only one action. The checker finds 210 ways to choose a fault set and five endorsers allowing four requesters. None permits five requesters under the same rule.

## Scope

A relay can have different preconditions. To infer anything from a relay threshold, prove that every chain of relays leads to an honest first relay with enough original evidence.

## Check the argument

- [Can five votes at one receiver be impossible at another?](../experiments-recovery.md#part-witnesses)
- [Supporting data · witnesses.json](../COMMONS.md#file-witnesses.json)

## What to try next

[Which request must precede the first honest cancellation relay?](../leads/cancel-relay.md)

## Background

- [Simple-IT: Practical Low-Latency Signature-Free BFT Consensus](../papers.md#simple-it) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/simple-it.md) (2026)
- [Simple and Fast Signature-Free Blockchain Consensus](../papers.md#signature-free-simplex) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/signature-free-simplex.md) (2026)

## Concepts

[Relay thresholds](../concepts/relay-threshold.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Binding a vote](../concepts/binding.md) · [Neutral reports](../concepts/neutral-report.md) · [Causal paths](../concepts/causal-paths.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)
