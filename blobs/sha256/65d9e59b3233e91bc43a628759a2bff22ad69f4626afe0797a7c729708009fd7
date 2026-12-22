---
id: "third-symbol"
title: "Can any two symbolic reports exclude a second answer?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["sensor-ambiguity", "byzantine-functions"]
submissions: ["505094bd-b3fb-4253-8398-f8b06f015c7c", "36d15460-c822-41a4-a07a-3b23262b03d1", "1f095b44-7c85-4c4a-8c7f-4e849db045ce"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/robust-decoding.md }
  - { rel: related, target: concepts/joint-binding.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/recovery-evidence.md }
---

# Can any two symbolic reports exclude a second answer?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Evidence test

With two symbolic senders, three explicit reporters and a faulty primary in at least one of the two outside histories consume all four available fault positions. A third symbolic role can leave room for a sender to change its candidate set.

## What to test

At receiver 6 compare all three sets, then every pair. Try {x, a}, {x, y, b} and {x, y, c}. Let the first sender show {y, a} only to 6 in the other history. Finally try three sets {x, zᵢ} where each honest sender voted for its own distinct zᵢ.

## What the evidence must show

Establish which complete sets the receiver can authenticate before acting. Prove that recovery excludes a rival with arbitrary honest votes, including different hidden values. Account for a failed test and a restoration that is late or absent.

## When to stop

Stop if a faulty reporter can remove the rival on both comparisons, the receiver needs an unavailable suffix, or the proof counts an honest vote for x merely because every pair agrees on x.

## Related submissions

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Research to consult

- [Distributed Source Coding in the Presence of Byzantine Sensors](../papers/sensor-ambiguity.md) (2008)
- [Byzantine Distributed Function Computation](../papers/byzantine-functions.md) (2025)

## Concepts

[Decoding with conflicting senders](../concepts/robust-decoding.md) · [Joint binding of vote fragments](../concepts/joint-binding.md) · [Possible fault sets](../concepts/fault-sets.md) · [Deferred votes](../concepts/deferred-vote.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Research question register](../data/leads.json)
