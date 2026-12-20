---
id: "incast"
title: "Incast"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["incast-jitter", "pacing-synchronization", "fastpass", "homa"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: timing-reading.md }
  - { rel: related, target: submissions/42bb3623.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/quorum-load.md }
  - { rel: related, target: concepts/totality-delay.md }
  - { rel: related, target: concepts/preemption-lag.md }
  - { rel: motivates, target: leads/hint-coupling.md }
  - { rel: motivates, target: leads/restoration-residual.md }
  - { rel: related, target: negatives/joint-effects.md }
  - { rel: related, target: negatives/wire-experiments.md }
---

# Incast

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Many senders respond to one receiver within a short interval. Their combined demand can exceed the capacity of a shared link or handler queue. In a finite replay identify the first busy interval and which required reply waits behind the others. The delay can arise even in a model without packet loss.

## Check the assumption

If three replies reach the same busy handler, how far can the last one move before its completion changes?

[Which delays travel with the packet?](../timing-reading.md)

## Questions to investigate

- [Can two faster hint schedules slow each other down?](../leads/hint-coupling.md)
- [Who still benefits when the full vote is sent?](../leads/restoration-residual.md)

## Counterexamples and limits

- [Discarding a slower change can hide a faster combination](../negatives/joint-effects.md)
- [Two shorter hint schedules can slow each other down](../negatives/wire-experiments.md)

## Submission studies

- [42bb3623 · Packed · Shorten whole references at three backups](../submissions/42bb3623.md) · rejected

## Papers

- [Data Center TCP (DCTCP)](../papers.md#incast-jitter) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/incast-jitter.md) (2010)
- [Understanding the Performance of TCP Pacing](../papers.md#pacing-synchronization) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/pacing-synchronization.md) (2000)
- [Fastpass: A Centralized “Zero-Queue” Datacenter Network](../papers/fastpass.md) (2014)
- [Homa: A Receiver-Driven Low-Latency Transport Protocol Using Network Priorities](../papers/homa.md) (2018)

## Nearby concepts

[Queue headroom](../concepts/queue-headroom.md) · [Order of local events](../concepts/event-order.md) · [Quorum load](../concepts/quorum-load.md) · [Totality delay](../concepts/totality-delay.md) · [Preemption lag](../concepts/preemption-lag.md)
