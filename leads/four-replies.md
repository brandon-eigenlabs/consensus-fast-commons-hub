---
id: "four-replies"
title: "Can one remote observer return with only four confirmations?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["eventual-knowledge", "reliable-cone", "disjoint-belief"]
submissions: ["5f1975e5-18bc-4c14-9e00-ecdec7da7751", "0b3c1c09-8e67-481f-8ffd-5c1a0893492a", "66b5ac53-2313-4c18-bd79-2cce1374ad2d"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: negatives/four-acks.md }
---

# Can one remote observer return with only four confirmations?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Conditional counterexample

Dropping one third-wave message can leave two early decisions compatible with the same history at a delayed participant. A single observer needs a recovery argument too.

## What to test

Fix a five-member group S and omitted participant d. Enumerate the other groups of size five that exclude d. Vary the inputs outside the common first-wave history and look for incompatible forced decisions.

## What the evidence must show

State the exact dependency of each confirmation and how oracle responses and fair continuations are coupled. Preserve agreement with the unanimous branch.

## When to stop

Stop if all six ordinary groups have the stated three-wave guarantee on arbitrary fresh inputs and the omitted sender supplies no equivalent evidence.

## Known limitations

- [A fixed missing acknowledgment leaves no universally safe roster](../negatives/four-acks.md)

## Related submissions

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted

## Research to consult

- [A Characterization of Eventual Byzantine Agreement](../papers.md#eventual-knowledge) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/eventual-knowledge.md) (2001)
- [Causality and Epistemic Reasoning in Byzantine Multi-Agent Systems](../papers.md#reliable-cone) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/reliable-cone.md) (2019)
- [A Sufficient Condition for Gaining Belief in Byzantine Fault-Tolerant Distributed Systems](../papers.md#disjoint-belief) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/disjoint-belief.md) (2023)

## Concepts

[Local knowledge](../concepts/local-knowledge.md) · [Speculative replies](../concepts/speculative-replies.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Research question register](../data/leads.json)
