---
id: "triple-view"
title: "Does recovery actually need the same honest witness?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["flexible-paxos", "fast-flexible", "relaxed-paxos", "thelma"]
submissions: ["45176d76-6210-4e0d-9e8c-242f98474049", "28602efb-5cf8-4227-88eb-7e34976bbb76", "5f1975e5-18bc-4c14-9e00-ecdec7da7751"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/quorum-intersection.md }
---

# Does recovery actually need the same honest witness?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation

Three five-member groups can share just one participant. A recovery proof that implicitly assumes this participant is honest leaves a gap.

## What to test

For each recovery view, list two rival earlier decisions that fit the authenticated messages. A pair of different honest witnesses may suffice if a proved invariant ties their contributions together. Construct a decision table and prove that one of the rivals is impossible.

## What the evidence must show

Allow a Byzantine sender to equivocate. Exclude a possibility only using evidence that is irrevocable for an honest node.

## When to stop

Stop if a single valid view admits two executions that force incompatible returns.

## Related submissions

- [45176d76 · Combine four equal votes with an explicit report](../submissions/45176d76.md) · accepted
- [28602efb · Calm · Name the group before learning its value](../submissions/28602efb.md) · accepted
- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted

## Research to consult

- [Flexible Paxos: Quorum Intersection Revisited](../papers.md#flexible-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/flexible-paxos.md) (2017)
- [Fast Flexible Paxos: Relaxing Quorum Intersection for Fast Paxos](../papers.md#fast-flexible) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-flexible.md) (2021)
- [Relaxed Paxos: Quorum Intersection Revisited (Again)](../papers.md#relaxed-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/relaxed-paxos.md) (2022)
- [Revisiting Fast Practical Byzantine Fault Tolerance: Thelma, Velma, and Zelma](../papers.md#thelma) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/thelma.md) (2018)

## Concepts

[Quorum families](../concepts/quorum-families.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Quorum intersection](../concepts/quorum-intersection.md)

[Research question register](../data/leads.json)
