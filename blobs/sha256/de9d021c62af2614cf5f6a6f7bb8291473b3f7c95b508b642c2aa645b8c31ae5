---
id: "trailer-window"
title: "How much queue variation can a priority vote tolerate?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["random-asynchrony", "connected-consensus"]
submissions: ["7f439355-10ef-4568-aae3-4942a3b2fe3b", "6bf452f6-4395-43ff-9184-cc17bda9fd44", "28c427b2-b9e1-4545-a24c-172cd2b4edff", "ee64fa09-300e-4fbc-ae5b-acf12fe4ac65", "68086856-ebaf-4beb-9b9d-329c88ee8e4e"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/timing-margin.md }
---

# How much queue variation can a priority vote tolerate?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Timing experiment

A shorter opening frame can move a trailing vote ahead of a local checkpoint after five copies. Shortening it further can put the vote ahead even after six copies. Either crossover can change which proposal an honest receiver prefers.

## What to test

Hold other protocol choices fixed. For each receiver, measure when the validated opening, the trailing message and the local hint are processed. Vary frame length, independent release delays and one competing frame. Record both signed margins, divergent early votes, recovery frequency and the maximum last honest commit by behavior.

## What the evidence must show

Use local events only for scheduling. Prove every selected sender belongs to the locally validated input set. Keep the quorum, lock and recovery arguments valid when the intended event order never occurs.

## When to stop

Stop if a faster median hides a slower behavior maximum, or a proposal is treated as widely delivered solely from a local ordering observation.

## Related submissions

- [7f439355 · Combine the first input with its sender’s early vote](../submissions/7f439355.md) · accepted
- [6bf452f6 · Limit padding to separate successive transmissions](../submissions/6bf452f6.md) · accepted
- [28c427b2 · Move priority from frame length to bounded release work](../submissions/28c427b2.md) · rejected
- [ee64fa09 · Use a trailing vote or ping to time a preferred advertisement](../submissions/ee64fa09.md) · rejected
- [68086856 · Widen the timing margin before choosing a backup](../submissions/68086856.md) · accepted

## Research to consult

- [Byzantine Consensus in the Random Asynchronous Model](../papers.md#random-asynchrony) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/random-asynchrony.md) (2025)
- [Multi-Valued Connected Consensus: A New Perspective on Crusader Agreement and Adopt-Commit](../papers.md#connected-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/connected-consensus.md) (2024)

## Concepts

[Input pacing](../concepts/input-pacing.md) · [Progress estimation](../concepts/progress-estimation.md) · [Optimistic decisions](../concepts/fast-path.md) · [Fallback and locks](../concepts/fallback.md) · [Timing margin](../concepts/timing-margin.md)

[Research question register](../data/leads.json)
