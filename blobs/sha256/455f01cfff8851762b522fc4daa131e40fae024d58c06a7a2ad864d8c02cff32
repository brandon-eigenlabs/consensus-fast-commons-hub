---
id: "binding-prefix"
title: "At which event does a single recovery value become inevitable?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["binding-crusader", "connected-consensus", "crusader-rounds"]
submissions: ["fd274d59-d076-4fdf-8eb9-0b1a71598acf", "82c90169-1fc0-46fc-9785-6b2e23631461", "8fabf5dd-4969-4fad-8b46-0c06666e72c8", "0b3c1c09-8e67-481f-8ffd-5c1a0893492a"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/split-brain.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
---

# At which event does a single recovery value become inevitable?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof question

Two complete histories can each satisfy agreement yet choose different values after exactly the same early events. An optimization that treats that earlier state as binding must rule out the second continuation.

## What to test

Save a global execution prefix at the first local ballot, the first group decision and the first validated return. At each cut, keep all hidden sender state fixed. Branch only on legal later deliveries, faulty actions and still-unrevealed choices. Search for two continuations yielding different honest returns.

## What the evidence must show

State precisely which proposed action needs binding. For that action, prove one candidate survives every continuation or retain the slower recovery rule. Prove progress separately under each fair continuation.

## When to stop

Stop if two continuations of the same prefix lead to different return values at a point the change treats as binding.

## Related submissions

- [fd274d59 · Lock a candidate before reliable broadcast](../submissions/fd274d59.md) · accepted
- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted
- [8fabf5dd · Find the minimum shared by candidate rows](../submissions/8fabf5dd.md) · accepted
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted

## Research to consult

- [Efficient and Adaptively Secure Asynchronous Binary Agreement via Binding Crusader Agreement](../papers.md#binding-crusader) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/binding-crusader.md) (2022)
- [Multi-Valued Connected Consensus: A New Perspective on Crusader Agreement and Adopt-Commit](../papers.md#connected-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/connected-consensus.md) (2024)
- [On the Round Complexity of Asynchronous Crusader Agreement](../papers.md#crusader-rounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/crusader-rounds.md) (2024)

## Concepts

[Decision evidence](../concepts/quorum-certificates.md) · [Fallback and locks](../concepts/fallback.md) · [Split-brain behavior](../concepts/split-brain.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md)

[Research question register](../data/leads.json)
