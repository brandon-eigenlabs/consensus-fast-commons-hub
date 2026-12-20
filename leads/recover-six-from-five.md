---
id: "recover-six-from-five"
title: "Can five reports preserve a decision made from six votes?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["orcaella", "fast-byzantine-consensus", "fast-smr", "banyan"]
submissions: ["5f1975e5-18bc-4c14-9e00-ecdec7da7751", "82c90169-1fc0-46fc-9785-6b2e23631461", "36d15460-c822-41a4-a07a-3b23262b03d1"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/recovery-threshold.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: negatives/five-report-split.md }
---

# Can five reports preserve a decision made from six votes?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Finite count and proof obligation

A six-vote decision may leave just two visible honest witnesses among five reports. With one fault established outside the five, at least three witnesses remain. That difference controls whether a simple count can distinguish the two values.

## What to test

Let 0 through 4 report y, x, x, y, y. Compare old x voters 012356 with faults 03 against old y voters 013456 with faults 01. Both include faulty 0. Replace 0 with 5 in the recovery group. Check which honest participant must now distinguish the cases.

## What the evidence must show

Prove that every honest old voter reports its actual vote, even if a repair or a timeout has intervened. Justify the fault outside the group in each proof branch. Show how to gather five reports without waiting forever in the branch where the excluded party is honest.

## When to stop

Stop if the rule infers a fault from delay, keeps the accused party among the five, or assumes a vote already fixed when a report can precede that vote.

## Known limitations

- [Five reports can hide incompatible decisions from six voters](../negatives/five-report-split.md)

## Related submissions

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected

## Research to consult

- [Orcaella: Hybrid Fault Tolerance with Client-Selectable Finality Latency](../papers.md#orcaella) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/orcaella.md) (2026)
- [Revisiting Optimal Resilience of Fast Byzantine Consensus](../papers.md#fast-byzantine-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-byzantine-consensus.md) (2021)
- [Optimality and Trade-Offs in Fast BFT SMR](../papers.md#fast-smr) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-smr.md) (2026)
- [Banyan: Fast Rotating Leader BFT](../papers.md#banyan) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/banyan.md) (2024)

## Concepts

[Threshold for recovering a prior decision](../concepts/recovery-threshold.md) · [Excluding a known fault](../concepts/excluded-fault.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Optimistic decisions](../concepts/fast-path.md)

[Research question register](../data/leads.json)
