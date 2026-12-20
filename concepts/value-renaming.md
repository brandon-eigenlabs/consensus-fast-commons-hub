---
id: "value-renaming"
title: "Value renaming"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["renaming-violations"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: hidden.md }
  - { rel: related, target: submissions/6e19a967.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/3cefc635.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: related, target: concepts/implicit-evidence.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: motivates, target: leads/two-interpretations.md }
  - { rel: related, target: negatives/fixed-map.md }
---

# Value renaming

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Map values to labels and specify exactly what the map must preserve. A proof can choose a different map for each proposed violation. In a vote comparison, changing the label of a genuine rival vote can remove the very evidence the proof must retain. A map on a table of facts also needs a separate justification if it is supposed to produce an executable history.

## Check the assumption

Keep every vote for the proposed rival. Which of the two rosters can you use for each rival value?

[What remains true when the vote is still hidden?](../hidden.md)

## Questions to investigate

- [Can two incomplete rosters exclude every rival?](../leads/two-interpretations.md)

## Counterexamples and limits

- [Preserving the two rivals at once rules out both useful maps](../negatives/fixed-map.md)

## Submission studies

- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Papers

- [On Reducing Linearizability to State Reachability](../papers.md#renaming-violations) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/renaming-violations.md) (2018)

## Nearby concepts

[Protocol refinement](../concepts/protocol-refinement.md) · [Lean certificate and replay](../concepts/verification.md) · [Confusability](../concepts/confusability.md) · [Evidence from a sender’s choice of message](../concepts/implicit-evidence.md) · [Deferred votes](../concepts/deferred-vote.md)
