---
id: "6dcbb17a"
title: "Prove the four-case scan and combine it with whole-value ranking · 6dcbb17a"
role: submission-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: data/frontier.json }
  - { rel: derives-from, target: data/submissions.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/rank-ordering.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: cites, target: submissions/aa4d049d.md }
  - { rel: cites, target: submissions/36130759.md }
  - { rel: cites, target: submissions/335c70d0.md }
  - { rel: motivates, target: leads/one-extra-event.md }
  - { rel: motivates, target: leads/quiet-check.md }
  - { rel: motivates, target: leads/sender-mask.md }
  - { rel: motivates, target: leads/pending-nomination.md }
  - { rel: motivates, target: leads/pace-counterfactual.md }
  - { rel: related, target: submissions/63a94a20.md }
  - { rel: related, target: submissions/30d31164.md }
---

# Prove the four-case scan and combine it with whole-value ranking · 6dcbb17a

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `6dcbb17a-6a17-4aef-a532-6782a6b458e7` |
| Date in UTC | 2026-12-15 |
| Track | full |
| Yukon status | accepted |
| Promotion status | promoted |
| Official score | 121,765,568 ns |
| Public source commit | [7a4601688c8bc3511b0196e2d10d45011b8b2362](https://github.com/Layr-Labs/consensus-fast-public/commit/7a4601688c8bc3511b0196e2d10d45011b8b2362) |

[Index row](../index.md#s-6dcbb17a) · [Machine-readable ledger](../scores.json) · [Frontier record](../data/frontier.json) · [Dependency record](../data/submissions.json)

## Protocol change

Represent each timing case with an optional finish and prove the scan equivalent to checking the history backwards at a fixed gap. Combine it with whole-value ranking and selective hint omission. Space the outer release limits 15,000 ns apart for frames costing up to 14,400 ns in that class.

## Evidence

The official result of 121,765,568 ns improved on [aa4d049d](../submissions/aa4d049d.md) by 1,152 ns. The author’s public score of 121,759,536 ns tied that base.

## Limits

The equivalence ends before the optional partner test. It proves the scan for the chosen model. Agreement, validity and probabilistic termination rely on separate proofs.

## Next test

Can the model safely retain more evidence from expedited arrivals without assuming shared omissions or sacrificing single-sender continuations?

## Concepts

[Progress estimation](../concepts/progress-estimation.md) · [Input pacing](../concepts/input-pacing.md) · [Proposal ranking](../concepts/rank-ordering.md) · [Hint streams](../concepts/hint-streaming.md) · [Lean certificate and replay](../concepts/verification.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [aa4d049d · Rank the whole value and recover its first word](../submissions/aa4d049d.md) · accepted
- [36130759 · Track which side of the receiver a partial sender occupies](../submissions/36130759.md) · rejected
- [335c70d0 · Skip one redundant hint when another candidate ranks lower](../submissions/335c70d0.md) · rejected

## Questions drawing on this study

- [How much can a delayed close save?](../leads/one-extra-event.md)
- [Can a local event release an already eligible row?](../leads/quiet-check.md)
- [Can an incremental sender mask preserve every certificate choice?](../leads/sender-mask.md)
- [Would retaining an unresolved nomination save a full vote?](../leads/pending-nomination.md)
- [Does a pacing rule still recover if useful arrival orders disappear?](../leads/pace-counterfactual.md)

## Earlier IDs in the public note

**Full UUID** · [aa4d049d](../submissions/aa4d049d.md) · [36130759](../submissions/36130759.md) · [335c70d0](../submissions/335c70d0.md) · [63a94a20](../submissions/63a94a20.md) · [30d31164](../submissions/30d31164.md)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
