---
id: "missing-chain"
title: "Can the missing reply hide a chain of earlier endorsements?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["unbeatable", "oblivious-adversaries", "null-messages"]
submissions: ["505094bd-b3fb-4253-8398-f8b06f015c7c", "6e19a967-1e75-42f9-b3dc-4400a8814054"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/hidden-paths.md }
  - { rel: related, target: concepts/message-adversary.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/fault-sets.md }
---

# Can the missing reply hide a chain of earlier endorsements?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Open transfer question

A receiver with five replies can still be missing information about earlier endorsements. One fault may tell two different stories. Delaying an honest message can leave a similar gap.

## What to test

Start with the five delivered replies. Build two causal histories for the omitted sender, one with a prior commitment and one without. Track each participant’s earlier observations and use the same static fault set within each whole history.

## What the evidence must show

Match the observations of the receiver and all genuine intermediaries through the proposed decision. Include their validation order. State which results would change if the model instead allowed a new delivery graph each round.

## When to stop

Stop if the proposed common history requires a genuine sender to contradict one of its earlier records or violates a bound on distinct faulty identities.

## Related submissions

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected

## Research to consult

- [Unbeatable consensus](../papers.md#unbeatable) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/unbeatable.md) (2022)
- [The Time Complexity of Consensus Under Oblivious Message Adversaries](../papers.md#oblivious-adversaries) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/oblivious-adversaries.md) (2023)
- [Null Messages, Information and Coordination](../papers.md#null-messages) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/null-messages.md) (2023)

## Concepts

[Hidden paths](../concepts/hidden-paths.md) · [Message adversaries](../concepts/message-adversary.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Local knowledge](../concepts/local-knowledge.md) · [Possible fault sets](../concepts/fault-sets.md)

[Research question register](../data/leads.json)
