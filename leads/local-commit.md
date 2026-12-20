---
id: "local-commit"
title: "What can a local commitment establish when the last five acknowledgments arrive?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["quorum-trees", "holistic-verification", "paxos-epr"]
submissions: ["3cefc635-3d84-4bc0-a678-08a70e1a6983", "36d15460-c822-41a4-a07a-3b23262b03d1", "505094bd-b3fb-4253-8398-f8b06f015c7c", "b5dd9db7-f8e9-4a04-81da-9422fb9a6997"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/supporting-group.md }
---

# What can a local commitment establish when the last five acknowledgments arrive?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Implemented in Triangle

Five senders can acknowledge activity while fewer than three explicitly confirm one value. A participant might itself have an irreversible commitment before the fifth acknowledgment arrives.

## What to test

Compare two histories with the same five senders. In one the receiver has a frozen commitment for x. In the other it has a vote and four reports. Map each irreversible action to its abstract event.

## What the evidence must show

Prove that all genuine commitments agree, that the local commitment survives every later step, and that the remaining agreements and recovery obligations still hold after a return.

## When to stop

Stop if the receiver can return using a vote that can still be superseded, or the proof requires a later message from a faulty node.

## Related submissions

- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted

## Research to consult

- [Quorum Tree Abstractions of Consensus Protocols](../papers.md#quorum-trees) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/quorum-trees.md) (2023)
- [Holistic Verification of Blockchain Consensus](../papers.md#holistic-verification) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/holistic-verification.md) (2022)
- [Paxos Made EPR: Decidable Reasoning about Distributed Protocols](../papers.md#paxos-epr) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paxos-epr.md) (2017)

## Concepts

[Protocol refinement](../concepts/protocol-refinement.md) · [Decision preconditions](../concepts/decision-conditions.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Supporting group](../concepts/supporting-group.md)

[Research question register](../data/leads.json)
