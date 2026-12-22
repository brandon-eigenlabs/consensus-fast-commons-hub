---
id: "totality-delay"
title: "Totality delay"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["paired-witness-broadcast", "black-marlin", "simple-it", "tail-at-scale"]
submissions: []
report-sections: ["related experiments-recovery.md#part-relay-floor"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/e59893bc.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/early-stopping.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: related, target: concepts/decision-dependent-communication.md }
  - { rel: related, target: concepts/incast.md }
  - { rel: motivates, target: leads/delivery-gap.md }
---

# Totality delay

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

The interval from the first honest delivery to the last in a broadcast instance. It differs from the elapsed time since the sender started. The graded metric uses time from the initial input to the last required decision among five participants.

## Check the assumption

Which receiver remains after the first participant can return, and what still holds it up?

[How early can one relay help?](../experiments-recovery.md#part-relay-floor)

## Questions to investigate

- [Which participant actually sets the time of the last return?](../leads/delivery-gap.md)

## Submission studies

- [e59893bc · Port unanimous Echo to the sharing-request baseline](../submissions/e59893bc.md) · accepted

## Papers

- [Optimistic Reliable Broadcast in Three Steps](../papers.md#paired-witness-broadcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paired-witness-broadcast.md) (2026)
- [DAG It Off: Latency Prefers No Common Coins](../papers.md#black-marlin) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/black-marlin.md) (2025)
- [Simple-IT: Practical Low-Latency Signature-Free BFT Consensus](../papers.md#simple-it) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/simple-it.md) (2026)
- [The Tail at Scale](../papers.md#tail-at-scale) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/tail-at-scale.md) (2013)

## Nearby concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Early deciding and early stopping](../concepts/early-stopping.md) · [Message delays](../concepts/communication-depth.md) · [Relay thresholds](../concepts/relay-threshold.md) · [How a decision changes later messages](../concepts/decision-dependent-communication.md) · [Incast](../concepts/incast.md)
