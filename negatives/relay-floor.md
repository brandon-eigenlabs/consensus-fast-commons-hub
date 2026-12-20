---
id: "relay-floor"
title: "An earlier relay can shift the slowest receiver"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["action-preconditions", "sync-early-rbc", "eventual-knowledge"]
submissions: []
report-sections: ["derives-from experiments-recovery.md#part-relay-floor", "derives-from COMMONS.md#file-relay-floor.json"]
relations:
  - { rel: derives-from, target: experiments-recovery.md }
  - { rel: derives-from, target: results-models.json }
  - { rel: motivates, target: leads/relay-target.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/early-stopping.md }
---

# An earlier relay can shift the slowest receiver

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Skipping one response at a relay does not automatically save a 40 μs handler at the last honest receiver.

## Witness

In the fixed crash roster, each of five relays can select one of four early targets or wait. Only two of the 3,125 patterns improve the optimistic full-relay bound of 151,694,080 ns. In both cases the bottleneck moves from 6 to 5. Its bound is 151,688,400 ns, a difference of 5,680 ns.

## Scope

The comparison fixes the earliest distinguishing response at 51,301,600 ns and assumes serial ordinary handlers, ordered broadcasts and a later upgrade. It compares optimistic lower bounds for this schedule. Different evidence or release dependencies need a new calculation.

## Check the argument

- [How early can one relay help?](../experiments-recovery.md#part-relay-floor)
- [Supporting data · relay-floor.json](../COMMONS.md#file-relay-floor.json)

## What to try next

[Which receiver can use a relay that is one report short?](../leads/relay-target.md)

## Background

- [Relating Knowledge and Coordinated Action: The Knowledge of Preconditions Principle](../papers.md#action-preconditions) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/action-preconditions.md) (2016)
- [Good-case Early-Stopping Latency of Synchronous Byzantine Reliable Broadcast: The Deterministic Case (Extended Version)](../papers.md#sync-early-rbc) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/sync-early-rbc.md) (2023)
- [A Characterization of Eventual Byzantine Agreement](../papers.md#eventual-knowledge) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/eventual-knowledge.md) (2001)

## Concepts

[Decision preconditions](../concepts/decision-conditions.md) · [Local knowledge](../concepts/local-knowledge.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Early deciding and early stopping](../concepts/early-stopping.md)
