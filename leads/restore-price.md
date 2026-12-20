---
id: "restore-price"
title: "Does saving a byte now make an explicit vote arrive too late?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["flutter", "abstract-bft", "two-step-bounds"]
submissions: ["3cefc635-3d84-4bc0-a678-08a70e1a6983", "36d15460-c822-41a4-a07a-3b23262b03d1", "505094bd-b3fb-4253-8398-f8b06f015c7c"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/delayed-correction.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: negatives/empty-vote.md }
---

# Does saving a byte now make an explicit vote arrive too late?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Measured tradeoff

A shorter first packet can speed up the usual case. A receiver that needs an explicit vote may have to wait through several intervening transmissions.

## What to test

Keep the early decision rule fixed. Compare shortening a packet only when the reply is long with shortening every eligible reply. Count how often each helps and the size of the largest delays in each class.

## What the evidence must show

Ensure each short form still has an unambiguous sender, value and purpose. A receiver must know exactly when it needs the missing vote, and progress must survive its nonarrival.

## When to stop

Stop if the weighted increase in the worst withholding case exceeds the saving in the other classes, or a restored value can be interpreted as a different sender action.

## Known limitations

- [Saving one byte more often can raise the mean delay](../negatives/empty-vote.md)

## Related submissions

- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Research to consult

- [Fast Byzantine Total Order Broadcast](../papers.md#flutter) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/flutter.md) (2026)
- [The Next 700 BFT Protocols](../papers.md#abstract-bft) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/abstract-bft.md) (2010)
- [Brief Announcement: Revisiting Lower Bounds for Two-Step Consensus](../papers.md#two-step-bounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/two-step-bounds.md) (2025)

## Concepts

[Delayed correction](../concepts/delayed-correction.md) · [Deferred votes](../concepts/deferred-vote.md) · [Paired comparison](../concepts/paired-comparison.md) · [Order of local events](../concepts/event-order.md) · [Wire encoding](../concepts/wire-encoding.md)

[Research question register](../data/leads.json)
