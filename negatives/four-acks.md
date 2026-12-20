---
id: "four-acks"
title: "A fixed missing acknowledgment leaves no universally safe roster"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["eventual-knowledge", "reliable-cone", "disjoint-belief"]
submissions: []
report-sections: ["derives-from COMMONS.md#file-four-acks.json"]
relations:
  - { rel: derives-from, target: four-acks.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/four-replies.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/recovery-evidence.md }
---

# A fixed missing acknowledgment leaves no universally safe roster

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Consider a remote return after five votes and four acknowledgments. Fix the omitted acknowledger d. Assume every five-member roster excluding d must support an ordinary three-wave decision for arbitrary fresh inputs.

## Witness

There are fifteen five-member rosters containing d. Write one as d and a set A of four peers. Let P contain each peer omitted alongside d by a guaranteed ordinary roster. With distinct fresh inputs, the replay argument restricts the short result to an input from A outside P. If all six ordinary rosters are guaranteed, every A lies inside P. No such short roster survives.

## Scope

The argument assumes replayable first messages and no equivalent third-wave evidence from d. A local decision by d or an earlier message already dependent on other second-wave responses changes those premises. The finite check tests identities and causal dependencies.

## Check the argument

- [Can a five-vote committee skip one acknowledgment?](../four-acks.md)
- [Supporting data · four-acks.json](../COMMONS.md#file-four-acks.json)

## What to try next

[Can one remote observer return with only four confirmations?](../leads/four-replies.md)

## Background

- [A Characterization of Eventual Byzantine Agreement](../papers.md#eventual-knowledge) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/eventual-knowledge.md) (2001)
- [Causality and Epistemic Reasoning in Byzantine Multi-Agent Systems](../papers.md#reliable-cone) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/reliable-cone.md) (2019)
- [A Sufficient Condition for Gaining Belief in Byzantine Fault-Tolerant Distributed Systems](../papers.md#disjoint-belief) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/disjoint-belief.md) (2023)

## Concepts

[Local knowledge](../concepts/local-knowledge.md) · [Speculative replies](../concepts/speculative-replies.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)
