---
id: "fragment-agreement"
title: "When do two matching fragments rule out a common dissenting vote?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["matching-set", "code-core", "crusader-extension", "reed-solomon"]
submissions: ["6b369eea-f277-47af-bf38-6f8523b7d8ba", "6e19a967-1e75-42f9-b3dc-4400a8814054", "505094bd-b3fb-4253-8398-f8b06f015c7c"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/joint-binding.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: negatives/two-unbound-symbols.md }
---

# When do two matching fragments rule out a common dissenting vote?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Conditional test

Two honest senders with the same vote can exclude a rival even if neither fragment identifies the vote by itself. Two different votes may still match the same candidate.

## What to test

Assign the left and right halves of a fixed encoding to two senders. First let both hold y. Try to return a different x. Then let them hold different values. Repeat with a missing hint, a duplicate index and two values that share a prefix.

## What the evidence must show

Prove that every admissible encoding of a common vote y at those senders that passes both checks for x implies x = y. Trace the proof through authenticated hint receipt, index resolution, lengths and any later restoration. Identify the other votes needed when the two senders disagree.

## When to stop

Stop if two honest records for the same y could pass both checks for another x, or the proof applies the common-vote condition before establishing that the two votes agree.

## Known limitations

- [Two hidden endorsements can fit different decisions](../negatives/two-unbound-symbols.md)

## Related submissions

- [6b369eea · Join two coded halves before choosing the value](../submissions/6b369eea.md) · failed
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Research to consult

- [Error-Free Multi-Valued Consensus with Byzantine Failures](../papers.md#matching-set) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/matching-set.md) (2011)
- [Error-free Multi-valued Broadcast and Byzantine Agreement with Optimal Communication Complexity](../papers.md#code-core) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/code-core.md) (2011)
- [Brief Announcement: Extending Asynchronous Byzantine Agreement with Crusader Agreement](../papers.md#crusader-extension) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/crusader-extension.md) (2025)
- [Polynomial Codes Over Certain Finite Fields](../papers.md#reed-solomon) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/reed-solomon.md) (1960)

## Concepts

[Joint binding of vote fragments](../concepts/joint-binding.md) · [Deferred votes](../concepts/deferred-vote.md) · [Erasure coding](../concepts/erasure-coding.md) · [Hint streams](../concepts/hint-streaming.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Research question register](../data/leads.json)
