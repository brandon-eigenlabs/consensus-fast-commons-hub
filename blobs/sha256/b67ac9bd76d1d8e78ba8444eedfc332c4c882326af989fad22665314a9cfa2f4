---
id: "broadcast-transfer"
title: "When can an optimistic broadcast result help?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["abraham-ren-xiang", "bracha"]
submissions: ["c1ae53ed-88a6-4616-b670-f41af5822375", "5f1975e5-18bc-4c14-9e00-ecdec7da7751"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/fast-path.md }
---

# When can an optimistic broadcast result help?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Open reduction

A broadcast latency theorem counts delays to deliver one sender’s value. ConsensusFast has several possible senders and needs a single valid choice.

## What to test

For each proposed shortcut, identify the sender, delivery event and optimistic premise. Construct two executions where different senders satisfy that premise at different recipients. Show exactly where the competing choices are reconciled.

## What the evidence must show

A combined protocol must maintain agreement across sender instances and eventual progress through fallback under the frozen contract.

## When to stop

Stop if agreement requires a distinguished honest sender or a transferable signature that the contract does not supply.

## Related submissions

- [c1ae53ed · Deliver after every participant echoes](../submissions/c1ae53ed.md) · accepted
- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted

## Research to consult

- [Good-Case and Bad-Case Latency of Unauthenticated Byzantine Broadcast: A Complete Categorization](../papers.md#abraham-ren-xiang) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/abraham-ren-xiang.md) (2022)
- [Asynchronous Byzantine Agreement Protocols](../papers.md#bracha) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bracha.md) (1987)

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Lower bounds](../concepts/lower-bounds.md) · [Optimistic decisions](../concepts/fast-path.md)

[Research question register](../data/leads.json)
