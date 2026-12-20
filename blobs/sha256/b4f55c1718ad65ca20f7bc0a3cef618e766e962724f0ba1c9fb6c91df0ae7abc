---
id: "late-check"
title: "Checking a deferred voter at the receiver can miss a disagreement at the sender"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["fast-paxos", "aspen", "two-step-bounds"]
submissions: []
report-sections: ["derives-from COMMONS.md#file-tentative.json"]
relations:
  - { rel: derives-from, target: tentative.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/exact-ack-group.md }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/supporting-group.md }
---

# Checking a deferred voter at the receiver can miss a disagreement at the sender

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

An explicit vote from 1 at a receiver does not imply that an earlier acknowledgment counted 1 correctly at its sender.

## Witness

In the paired evidence example, 2 relied on a symbol in 01234. A participant who receives five acknowledgments from 01245 can see an explicit x from a faulty 1 even when 2 would have received y. In the other history an honest 1 voted y. Keeping the supporting group fixed would exclude this example.

## Scope

This is a conditional comparison of evidence for a proposed rule change. The finite check finds placements for all 30 group and signer choices if an unmarked vote is permitted in the opposing group. It leaves the legality of replay through recovery open.

## Check the argument

- [Can one early acknowledgment wait for the evidence?](../tentative.md)
- [Supporting data · tentative.json](../COMMONS.md#file-tentative.json)

## What to try next

[What does requiring the same five senders rule out?](../leads/exact-ack-group.md)

## Background

- [Fast Paxos](../papers.md#fast-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-paxos.md) (2006)
- [Aspen: Making Leaderless BFT Fast Paths Practical with Synchronized Clocks](../papers.md#aspen) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/aspen.md) (2026)
- [Brief Announcement: Revisiting Lower Bounds for Two-Step Consensus](../papers.md#two-step-bounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/two-step-bounds.md) (2025)

## Concepts

[Tentative acknowledgment](../concepts/tentative-ack.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Reusing a group report](../concepts/row-reuse.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Supporting group](../concepts/supporting-group.md)
