---
id: "switch-ack-binding"
title: "What does a short acknowledgment certify after a switch?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["basic-hotstuff", "bft-forensics", "scalable-accountability", "fast-tendermint"]
submissions: ["fb797c53-a5ef-4f91-bfda-315629822e56", "a7704e29-d183-46ae-b539-839828315704", "6e19a967-1e75-42f9-b3dc-4400a8814054", "505094bd-b3fb-4253-8398-f8b06f015c7c"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/backup-switch.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/neutral-report.md }
---

# What does a short acknowledgment certify after a switch?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof obligation and paired controls

An honest sender can retain its unmarked vote for x while committing to y. A recipient that binds every short acknowledgment to the sender’s old vote can then infer a commitment the sender never made.

## What to test

Hold the original votes fixed. Compare a roster-only reply, a reply bound to the new value and an explicit commitment. For each choice delay the full state at one honest receiver, let both faulty participants stop and determine which local facts justify the first value-bearing acknowledgment.

## What the evidence must show

Separate evidence that the sender committed to something from evidence for a particular value. Prove that each usable acknowledgment binds the intended value and that every honest recovery can obtain enough witnesses after a return.

## When to stop

Stop if the same authenticated history still admits two inferred values, or progress requires another message from a faulty participant.

## Related submissions

- [fb797c53 · Give one empty message to a vote and another to a stub](../submissions/fb797c53.md) · rejected
- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Research to consult

- [HotStuff: BFT Consensus with Linearity and Responsiveness](../papers.md#basic-hotstuff) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/basic-hotstuff.md) (2019)
- [BFT Protocol Forensics](../papers.md#bft-forensics) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bft-forensics.md) (2021)
- [Scalable Accountable Byzantine Agreement and Beyond](../papers.md#scalable-accountability) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/scalable-accountability.md) (2026)
- [Fast Tendermint: Speeding Up a Foundational Consensus Protocol](../papers.md#fast-tendermint) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-tendermint.md) (2026)

## Concepts

[Switching a backup vote](../concepts/backup-switch.md) · [Binding a vote](../concepts/binding.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Wire encoding](../concepts/wire-encoding.md) · [Decision preconditions](../concepts/decision-conditions.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Neutral reports](../concepts/neutral-report.md)

[Research question register](../data/leads.json)
