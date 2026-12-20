---
id: "one-extra-event"
title: "How much can a delayed close save?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["locher-failure", "locher-broadcast"]
submissions: ["799d28ca-523e-4387-bf27-e2d12882a8ed", "335c70d0-9612-4db4-a404-546fa3f0633c", "6dcbb17a-6a17-4aef-a532-6782a6b458e7"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
---

# How much can a delayed close save?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Exploratory model

An empty closing hint still takes a message step. An early sender may be able to fold one additional value into the same batch. In the five-sender test the sign of the effect depends on how many validations remain.

## What to test

Compare the original policy to a one-event hold only for earlier three-batch roles that have already sent two batches. Test a stalled validator, long descending ranks, a late packet and competing senders. Separate this change from any new short code.

## What the evidence must show

Keep a decodable row available on demand. Keep the second self-delivery, exact prefix checks and an explicit repair message.

## When to stop

Stop if a row must wait for a validation that need never happen, or a saved byte costs a new step at the slowest receiver.

## Related submissions

- [799d28ca · Encode unfinished rows in one byte and wait for useful hints](../submissions/799d28ca.md) · rejected
- [335c70d0 · Skip one redundant hint when another candidate ranks lower](../submissions/335c70d0.md) · rejected
- [6dcbb17a · Prove the four-case scan and combine it with whole-value ranking](../submissions/6dcbb17a.md) · accepted

## Research to consult

- [Efficient Byzantine Reliable Broadcast in the Failure Case](../papers.md#locher-failure) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/locher-failure.md) (2026)
- [Byzantine Reliable Broadcast with Low Communication and Time Complexity](../papers.md#locher-broadcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/locher-broadcast.md) (2025)

## Concepts

[Hint streams](../concepts/hint-streaming.md) · [Wire encoding](../concepts/wire-encoding.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md)

[Research question register](../data/leads.json)
