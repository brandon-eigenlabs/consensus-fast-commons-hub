---
id: "late-positive"
title: "Can a late vote enable a return after recovery has begun?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["flutter", "abstract-bft", "aspen"]
submissions: ["3cefc635-3d84-4bc0-a678-08a70e1a6983", "505094bd-b3fb-4253-8398-f8b06f015c7c", "36d15460-c822-41a4-a07a-3b23262b03d1"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/delayed-correction.md }
---

# Can a late vote enable a return after recovery has begun?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation

A participant may have sent a recovery input by the time the deferred vote arrives. A later return must still agree with every outcome that earlier input permits.

## What to test

Move the explicit vote from 1 across the first recovery message. For each delivery order, enumerate which fallback values are still possible when the fast condition first holds.

## What the evidence must show

Show that a fast return forces every still-possible recovery decision to its value, including at a participant that receives no later correction.

## When to stop

Stop if one admissible earlier recovery input can enable a conflicting decision, or the fast return requires withdrawing a message another participant may already have used.

## Related submissions

- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected

## Research to consult

- [Fast Byzantine Total Order Broadcast](../papers.md#flutter) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/flutter.md) (2026)
- [The Next 700 BFT Protocols](../papers.md#abstract-bft) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/abstract-bft.md) (2010)
- [Aspen: Making Leaderless BFT Fast Paths Practical with Synchronized Clocks](../papers.md#aspen) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/aspen.md) (2026)

## Concepts

[Tentative acknowledgment](../concepts/tentative-ack.md) · [Fallback and locks](../concepts/fallback.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Order of local events](../concepts/event-order.md) · [Delayed correction](../concepts/delayed-correction.md)

[Research question register](../data/leads.json)
