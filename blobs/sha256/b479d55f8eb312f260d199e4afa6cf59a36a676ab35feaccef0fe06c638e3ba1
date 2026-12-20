---
id: "prefix-guard"
title: "An extra checkpoint can spoil the literal pattern"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["dynamic-por", "timing-inversion"]
submissions: []
relations:
  - { rel: derives-from, target: crossover.md }
  - { rel: derives-from, target: crossover.json }
  - { rel: motivates, target: leads/checkpoint-order.md }
  - { rel: related, target: concepts/event-independence.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/verification.md }
---

# An extra checkpoint can spoil the literal pattern

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

For voter 3, insert a checkpoint between 2 and 0 in the decisive sequence 2, 0, 1. Compare the exact sequence with a test on the chosen vote and received advertisements.

## Witness

The advertisement order stays the same and the model still votes for 1. The exact test fails. In the six-advertiser exercise, 18 of the 42 passing orders at each voter differ in this way.

## Scope

The abstract action omits the final length test and counts complete orders with the same prefix separately. Permuting the advertisements themselves can change the vote.

## Check the argument

- [Which reply should reach the receiver first?](../crossover.md)
- [Supporting data · crossover.json](../crossover.json)

## What to try next

[Which orders can the membership test safely forget?](../leads/checkpoint-order.md)

## Background

- [Dynamic Partial-Order Reduction for Model Checking Software](../papers/dynamic-por.md) (2005)
- [Timing Anomalies in Dynamically Scheduled Microprocessors](../papers/timing-inversion.md) (1999)

## Concepts

[Independence of events](../concepts/event-independence.md) · [Local knowledge](../concepts/local-knowledge.md) · [Order of local events](../concepts/event-order.md) · [Lean certificate and replay](../concepts/verification.md)
