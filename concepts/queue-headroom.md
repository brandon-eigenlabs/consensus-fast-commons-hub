---
id: "queue-headroom"
title: "Queue headroom"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["bandwidth-headroom", "incast-jitter", "feedback-prefetch", "fastpass", "homa"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: timing-reading.md }
  - { rel: related, target: submissions/4629e43b.md }
  - { rel: related, target: submissions/fdc67f8d.md }
  - { rel: related, target: submissions/bc736549.md }
  - { rel: related, target: submissions/719dabb7.md }
  - { rel: related, target: submissions/4143e18a.md }
  - { rel: related, target: submissions/22cacd0e.md }
  - { rel: related, target: submissions/769be922.md }
  - { rel: related, target: submissions/9ea4970a.md }
  - { rel: related, target: submissions/cc2db5e9.md }
  - { rel: related, target: submissions/1b5fb1be.md }
  - { rel: related, target: submissions/ce8bb71a.md }
  - { rel: related, target: submissions/87d2cbb1.md }
  - { rel: related, target: submissions/4fa05741.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/incast.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/prefetch-timeliness.md }
  - { rel: related, target: concepts/critical-path-switch.md }
  - { rel: related, target: concepts/preemption-lag.md }
  - { rel: motivates, target: leads/hint-coupling.md }
  - { rel: motivates, target: leads/restoration-residual.md }
  - { rel: motivates, target: leads/callback-crossover.md }
  - { rel: related, target: negatives/spacing-cost.md }
  - { rel: related, target: negatives/joint-effects.md }
  - { rel: related, target: negatives/wire-experiments.md }
---

# Queue headroom

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Spare service capacity can let a short urgent arrival pass with little waiting. State which queue, interval and resource are being measured. Moving traffic away from a receiver’s busy interval can still leave it waiting at the sender. A gap between event timestamps alone says little about how much service remains.

## Check the assumption

The sender can release an advertisement 500 ns sooner. Which earlier frame might keep it from leaving 500 ns sooner?

[Which delays travel with the packet?](../timing-reading.md)

## Questions to investigate

- [Can two faster hint schedules slow each other down?](../leads/hint-coupling.md)
- [Who still benefits when the full vote is sent?](../leads/restoration-residual.md)
- [How much spacing actually reverses a pair of replies?](../leads/callback-crossover.md)

## Counterexamples and limits

- [A helpful wait at one receiver hurts another](../negatives/spacing-cost.md)
- [Discarding a slower change can hide a faster combination](../negatives/joint-effects.md)
- [Two shorter hint schedules can slow each other down](../negatives/wire-experiments.md)

## Submission studies

- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [fdc67f8d · Spacing · Make room for an earlier group report](../submissions/fdc67f8d.md) · rejected
- [bc736549 · Open fallback after a bounded vote-quorum window](../submissions/bc736549.md) · accepted
- [719dabb7 · A row wait backed by the sender’s own message](../submissions/719dabb7.md) · rejected
- [4143e18a · Longer hint coverage improves one maximum](../submissions/4143e18a.md) · rejected

[All related entries in the concept index](../concepts.md#queue-headroom)

## Papers

- [Less Is More: Trading a Little Bandwidth for Ultra-Low Latency in the Data Center](../papers.md#bandwidth-headroom) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bandwidth-headroom.md) (2012)
- [Data Center TCP (DCTCP)](../papers.md#incast-jitter) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/incast-jitter.md) (2010)
- [Feedback Directed Prefetching: Improving the Performance and Bandwidth-Efficiency of Hardware Prefetchers](../papers/feedback-prefetch.md) (2007)
- [Fastpass: A Centralized “Zero-Queue” Datacenter Network](../papers/fastpass.md) (2014)
- [Homa: A Receiver-Driven Low-Latency Transport Protocol Using Network Priorities](../papers/homa.md) (2018)

## Nearby concepts

[Input pacing](../concepts/input-pacing.md) · [Order of local events](../concepts/event-order.md) · [Hint streams](../concepts/hint-streaming.md) · [Incast](../concepts/incast.md) · [Timing margin](../concepts/timing-margin.md) · [Prefetch timeliness](../concepts/prefetch-timeliness.md) · [Critical path switch](../concepts/critical-path-switch.md) · [Preemption lag](../concepts/preemption-lag.md)
