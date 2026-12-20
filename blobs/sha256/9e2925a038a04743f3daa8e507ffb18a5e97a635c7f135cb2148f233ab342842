---
id: "quiet-check"
title: "Can a local event release an already eligible row?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["round-rigid-verification", "revisiting-binary-consensus"]
submissions: ["1ced3b11-7e43-4eb5-a968-93e9bfc9d9be", "aa4d049d-38d3-4573-bdc8-dea51f5007ec", "6dcbb17a-6a17-4aef-a532-6782a6b458e7"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/verification.md }
---

# Can a local event release an already eligible row?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Candidate design

A node may have a quorum of five validated inputs before the local hint that would release a row. One scheduled service opportunity could revisit that guard sooner. Additional work may instead compete with a useful input.

## What to test

Let the sender arm one callback before its first hint. Record the number of distinct inputs. Only an unchanged five-entry validated set can use the new trigger. Compare which cases actually change their last honest commit. Delay the callback indefinitely in the proof analysis and vary its relative order in the model.

## What the evidence must show

Require the existing readiness predicate. Neither the event nor its contents add a voter, certify a missing peer or prove elapsed network time. The general fallback must remain available.

## When to stop

Stop if a repeated packet can advance quorum, or a caller can arm unbounded requests. Reject an improvement to a local queue if the end-to-end score regresses consistently.

## Related submissions

- [1ced3b11 · Restore a wider timing estimate and resolve hinted values exactly](../submissions/1ced3b11.md) · rejected
- [aa4d049d · Rank the whole value and recover its first word](../submissions/aa4d049d.md) · accepted
- [6dcbb17a · Prove the four-case scan and combine it with whole-value ranking](../submissions/6dcbb17a.md) · accepted

## Research to consult

- [Verification of Randomized Consensus Algorithms Under Round-Rigid Adversaries](../papers.md#round-rigid-verification) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/round-rigid-verification.md) (2019)
- [Brief Announcement: Revisiting Signature-Free Asynchronous Byzantine Consensus](../papers.md#revisiting-binary-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/revisiting-binary-consensus.md) (2021)

## Concepts

[Input pacing](../concepts/input-pacing.md) · [Progress estimation](../concepts/progress-estimation.md) · [Optimistic decisions](../concepts/fast-path.md) · [Lean certificate and replay](../concepts/verification.md)

[Research question register](../data/leads.json)
