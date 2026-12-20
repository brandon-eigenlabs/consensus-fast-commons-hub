---
id: "five-report-split"
title: "Five reports can hide incompatible decisions from six voters"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["orcaella", "fast-byzantine-consensus", "fast-smr", "banyan"]
submissions: []
report-sections: ["derives-from COMMONS.md#file-counts.json"]
relations:
  - { rel: derives-from, target: counts.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/recover-six-from-five.md }
  - { rel: related, target: concepts/recovery-threshold.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/fast-path.md }
---

# Five reports can hide incompatible decisions from six voters

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

If 0 is known faulty but still appears among the five reporters, its report can hide a vote. Whether it is included changes the threshold.

## Witness

Take reports y, x, x, y, y from 0 through 4. With faults 0 and 3, voters 012356 could have supported x. With faults 0 and 1, voters 013456 could have supported y. Remove 0 and include a fifth nonprimary report. Now three honest matching reports must survive.

## Scope

This example tests what can be learned from five reports alone. Direct evidence from the primary or an irrevocable no-vote from an honest receiver can sharpen the conclusion.

## Check the argument

- [Recovering a six-vote decision](../counts.md)
- [Supporting data · counts.json](../COMMONS.md#file-counts.json)

## What to try next

[Can five reports preserve a decision made from six votes?](../leads/recover-six-from-five.md)

## Background

- [Orcaella: Hybrid Fault Tolerance with Client-Selectable Finality Latency](../papers.md#orcaella) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/orcaella.md) (2026)
- [Revisiting Optimal Resilience of Fast Byzantine Consensus](../papers.md#fast-byzantine-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-byzantine-consensus.md) (2021)
- [Optimality and Trade-Offs in Fast BFT SMR](../papers.md#fast-smr) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-smr.md) (2026)
- [Banyan: Fast Rotating Leader BFT](../papers.md#banyan) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/banyan.md) (2024)

## Concepts

[Threshold for recovering a prior decision](../concepts/recovery-threshold.md) · [Excluding a known fault](../concepts/excluded-fault.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Optimistic decisions](../concepts/fast-path.md)
