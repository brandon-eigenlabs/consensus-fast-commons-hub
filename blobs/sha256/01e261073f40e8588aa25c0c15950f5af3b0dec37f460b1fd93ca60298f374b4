---
id: "commit-bridge"
title: "Can an early decision survive a partial view?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["bracha", "flp"]
submissions: ["5f1975e5-18bc-4c14-9e00-ecdec7da7751", "fd274d59-d076-4fdf-8eb9-0b1a71598acf", "82c90169-1fc0-46fc-9785-6b2e23631461"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-certificates.md }
---

# Can an early decision survive a partial view?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation

A single receiver may decide while another receiver sees only fragments. Counting a sender once is necessary, yet the sender may be allowed to support different phases with different meanings.

## What to test

Enumerate pairs of size-five sender sets. Put both faulty identities in the intersection, delay one honest message to a second receiver and follow the fallback candidates still allowed. Specify the honest transition that excludes a conflicting value.

## What the evidence must show

Preserve local validation, distinct senders and the invariant linking an early commit to every later fallback choice.

## When to stop

Stop if one reachable honest state supports both a decided value and an incompatible fallback candidate.

## Related submissions

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [fd274d59 · Lock a candidate before reliable broadcast](../submissions/fd274d59.md) · accepted
- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted

## Research to consult

- [Asynchronous Byzantine Agreement Protocols](../papers.md#bracha) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bracha.md) (1987)
- [Impossibility of Distributed Consensus with One Faulty Process](../papers.md#flp) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/flp.md) (1985)

## Concepts

[Fallback and locks](../concepts/fallback.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Decision evidence](../concepts/quorum-certificates.md)

[Research question register](../data/leads.json)
