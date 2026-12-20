---
id: "vote-before-receipt"
title: "Which packet arrived before the acknowledgment?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["bythos", "fire", "frugal"]
submissions: ["4629e43b-63c0-4669-bf3b-9926b899825b", "505094bd-b3fb-4253-8398-f8b06f015c7c", "36d15460-c822-41a4-a07a-3b23262b03d1", "3cefc635-3d84-4bc0-a678-08a70e1a6983"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/recovery-evidence.md }
---

# Which packet arrived before the acknowledgment?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation

An acknowledgment may concern a group whose first report came from a sender that later equivocates. A receiver collecting the acknowledgment and a matching vote can see both facts after the acknowledgment was produced.

## What to test

Hold the final messages visible to 6 fixed. At 3 vary the order of the report from 5, the explicit vote by 3 and the acknowledgment. When 5 is faulty, let it name different groups to the two recipients. Record what 3 had actually checked when it acknowledged.

## What the evidence must show

For each branch in which 6 relies on that earlier check, derive the required ordering and value from an honest transition and the evidence available at 6. If the acknowledgment can travel earlier, identify the additional evidence needed before a return.

## When to stop

Stop if the proof assumes a particular message was received solely from its having been sent, or uses a vote that was unavailable at the action it purports to justify.

## Related submissions

- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted

## Research to consult

- [Compositional Verification of Composite Byzantine Protocols](../papers.md#bythos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bythos.md) (2024)
- [Fire!](../papers.md#fire) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fire.md) (2021)
- [Frugal Byzantine Computing](../papers.md#frugal) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/frugal.md) (2021)

## Concepts

[Evidence of receipt](../concepts/receipt-evidence.md) · [Designated local voter](../concepts/designated-voter.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Order of local events](../concepts/event-order.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Research question register](../data/leads.json)
