---
id: "empty-vote"
title: "Saving one byte more often can raise the mean delay"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["flutter", "abstract-bft", "two-step-bounds"]
submissions: []
report-sections: ["derives-from COMMONS.md#file-tentative.json"]
relations:
  - { rel: derives-from, target: tentative.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/restore-price.md }
  - { rel: related, target: concepts/delayed-correction.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/wire-encoding.md }
---

# Saving one byte more often can raise the mean delay

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Shortening a deferred vote even when it could have been sent directly need not reduce the weighted maximum.

## Witness

Across 2,600 modeled suites an empty symbol followed by an explicit full vote improved 1,692 suites and slowed 809. Its average weighted cost rose by 399.47 ns. The 160 ns saving in the honest class was smaller than the impact of a delayed vote under withholding.

## Scope

The exercise compares schedules with fixed acknowledgment rules. It excludes arbitrary recovery and gives no production score. Better placement of the restored vote could change the result.

## Check the argument

- [Can one early acknowledgment wait for the evidence?](../tentative.md)
- [Supporting data · tentative.json](../COMMONS.md#file-tentative.json)

## What to try next

[Does saving a byte now make an explicit vote arrive too late?](../leads/restore-price.md)

## Background

- [Fast Byzantine Total Order Broadcast](../papers.md#flutter) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/flutter.md) (2026)
- [The Next 700 BFT Protocols](../papers.md#abstract-bft) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/abstract-bft.md) (2010)
- [Brief Announcement: Revisiting Lower Bounds for Two-Step Consensus](../papers.md#two-step-bounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/two-step-bounds.md) (2025)

## Concepts

[Delayed correction](../concepts/delayed-correction.md) · [Deferred votes](../concepts/deferred-vote.md) · [Paired comparison](../concepts/paired-comparison.md) · [Order of local events](../concepts/event-order.md) · [Wire encoding](../concepts/wire-encoding.md)
