---
id: "joint-binding"
title: "Joint binding of vote fragments"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["matching-set", "code-core", "crusader-extension", "byzantine-functions"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: two-symbols.md }
  - { rel: related, target: submissions/6b369eea.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/erasure-coding.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/singleton-preimage.md }
  - { rel: related, target: concepts/robust-decoding.md }
  - { rel: motivates, target: leads/fragment-agreement.md }
  - { rel: motivates, target: leads/two-interpretations.md }
  - { rel: motivates, target: leads/third-symbol.md }
  - { rel: related, target: negatives/fixed-map.md }
  - { rel: related, target: negatives/two-unbound-symbols.md }
---

# Joint binding of vote fragments

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Suppose two honest senders encode the same vote. If their two labels together admit only that value, they bind the common vote jointly. Either label may still match several values. If the senders voted differently, a candidate can match both labels without being either sender’s vote.

## Check the assumption

When do two labels identify a value if the senders voted alike? What changes when their votes can differ?

[Can two positive votes stay unresolved on a fast return?](../two-symbols.md)

## Questions to investigate

- [When do two matching fragments rule out a common dissenting vote?](../leads/fragment-agreement.md)
- [Can two incomplete rosters exclude every rival?](../leads/two-interpretations.md)
- [Can any two symbolic reports exclude a second answer?](../leads/third-symbol.md)

## Counterexamples and limits

- [Preserving the two rivals at once rules out both useful maps](../negatives/fixed-map.md)
- [Two hidden endorsements can fit different decisions](../negatives/two-unbound-symbols.md)

## Submission studies

- [6b369eea · Join two coded halves before choosing the value](../submissions/6b369eea.md) · failed
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Papers

- [Error-Free Multi-Valued Consensus with Byzantine Failures](../papers.md#matching-set) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/matching-set.md) (2011)
- [Error-free Multi-valued Broadcast and Byzantine Agreement with Optimal Communication Complexity](../papers.md#code-core) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/code-core.md) (2011)
- [Brief Announcement: Extending Asynchronous Byzantine Agreement with Crusader Agreement](../papers.md#crusader-extension) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/crusader-extension.md) (2025)
- [Byzantine Distributed Function Computation](../papers/byzantine-functions.md) (2025)

## Nearby concepts

[Binding a vote](../concepts/binding.md) · [Erasure coding](../concepts/erasure-coding.md) · [Deferred votes](../concepts/deferred-vote.md) · [Evidence of origin](../concepts/origin-evidence.md) · [A label with one possible source value](../concepts/singleton-preimage.md) · [Decoding with conflicting senders](../concepts/robust-decoding.md)
