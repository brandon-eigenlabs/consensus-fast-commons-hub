---
id: "pending-nomination"
title: "Would retaining an unresolved nomination save a full vote?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["supported-broadcast", "graded-dispersal", "abel"]
submissions: ["53cca95d-b832-4816-9b57-3e5bf3804b00", "6dcbb17a-6a17-4aef-a532-6782a6b458e7", "3fda565a-9884-4067-b3b6-6eaacb258068"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/verification.md }
---

# Would retaining an unresolved nomination save a full vote?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Receiver experiment

An indexed nomination needs an earlier hint. A later empty vote needs that nomination. If either dependency arrives late, a receiver can miss a compact vote and wait for the full resend.

## What to test

Compare four receiver policies that keep neither, either or both pending references for one eligible sender. Exercise all orders of a hint, an indexed nomination and an empty vote. Add a full resend, a repeated index, conflicting values and an absent hint. Count votes resolved before repair, memory held and the last honest commit.

## What the evidence must show

Anchor each pending reference to the original sender and exact index. Preserve the first recorded vote, keep the full resend available and check that a late resolution preserves the sender’s nomination and vote invariants. Bound pending state even when a sender never completes.

## When to stop

Stop if an ambiguous dependency supplies a vote, pending work can block recovery, or no reordered dependency occurs before a measured bottleneck.

## Related submissions

- [53cca95d · Send candidate hints before the row is due](../submissions/53cca95d.md) · accepted
- [6dcbb17a · Prove the four-case scan and combine it with whole-value ranking](../submissions/6dcbb17a.md) · accepted
- [3fda565a · Let the nominator vote with two advertisements outstanding](../submissions/3fda565a.md) · rejected

## Research to consult

- [Asynchronous Byzantine Lattice Agreement with Logarithmic Response Time and Optimal Resilience](../papers.md#supported-broadcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/supported-broadcast.md) (2026)
- [Simple Is COOL: Graded Dispersal and Its Applications for Byzantine Fault Tolerance](../papers.md#graded-dispersal) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/graded-dispersal.md) (2025)
- [ABEL: Perfect Asynchronous Byzantine Extension from List-Decoding](../papers.md#abel) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/abel.md) (2025)

## Concepts

[Hint streams](../concepts/hint-streaming.md) · [Wire encoding](../concepts/wire-encoding.md) · [Fallback and locks](../concepts/fallback.md) · [Lean certificate and replay](../concepts/verification.md)

[Research question register](../data/leads.json)
