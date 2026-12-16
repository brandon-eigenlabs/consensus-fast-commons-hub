---
id: "6dcbb17a"
title: "Prove the four-case scan and combine it with whole-value ranking · 6dcbb17a"
role: submission-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: ["1bc7fde5-3ce1-4987-b105-33262339bf55", "1ced3b11-7e43-4eb5-a968-93e9bfc9d9be", "214b77e5-5b91-417b-92f5-fd83c47381df", "28c427b2-b9e1-4545-a24c-172cd2b4edff", "30d31164-2636-4644-8a1f-0498e138d754", "335c70d0-9612-4db4-a404-546fa3f0633c", "36130759-754c-42e0-83cf-43a33e57792a", "5acab2a0-2cad-4bf6-a136-4f20b17ef478", "63a94a20-68a8-4fac-abdd-84d3865f2bd7", "7a2ce48d-9af6-4642-a8a6-3ad90f4511d5", "aa4d049d-38d3-4573-bdc8-dea51f5007ec", "c5b58667-4080-4e55-ae22-162d36328f2b", "d197dff8-a48d-47c2-94fe-c5e3a65b17c1", "d63ef864-ff84-42b4-9b3b-29e03878c037"]
archived-submissions: ["fba126dc-6649-44ff-813e-532f3a41a118"]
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
  - { rel: motivates, target: leads/one-extra-event.md }
  - { rel: motivates, target: leads/quiet-check.md }
  - { rel: motivates, target: leads/sender-mask.md }
  - { rel: motivates, target: leads/pending-nomination.md }
  - { rel: motivates, target: leads/pace-counterfactual.md }
  - { rel: related, target: submissions/README.md }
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

## Dependencies recorded by Yukon

The lineage dataset distinguishes declared dependencies from applied attribution. A listed dependency alone establishes no award.

- [1bc7fde5 · Update three completion estimates as each message arrives](../submissions/1bc7fde5.md) · rejected
- [1ced3b11 · Restore a wider timing estimate and resolve hinted values exactly](../submissions/1ced3b11.md) · rejected
- [214b77e5 · Vote and row thresholds ask different questions](../submissions/214b77e5.md) · rejected
- [28c427b2 · Move priority from frame length to bounded release work](../submissions/28c427b2.md) · rejected
- [30d31164 · Skip a nomination that already has a short reference](../submissions/30d31164.md) · accepted
- [335c70d0 · Skip one redundant hint when another candidate ranks lower](../submissions/335c70d0.md) · rejected
- [36130759 · Track which side of the receiver a partial sender occupies](../submissions/36130759.md) · rejected
- [5acab2a0 · Nominate early enough to reuse a short vote](../submissions/5acab2a0.md) · rejected
- [63a94a20 · Leave room for one frame between release times](../submissions/63a94a20.md) · accepted
- [7a2ce48d · Name a provisional roster before all five inputs arrive](../submissions/7a2ce48d.md) · rejected
- [aa4d049d · Rank the whole value and recover its first word](../submissions/aa4d049d.md) · accepted
- [c5b58667 · Shorten the wait after a validated quorum](../submissions/c5b58667.md) · rejected
- [d197dff8 · Keep exact hints while staggering the last batch](../submissions/d197dff8.md) · rejected
- [d63ef864 · Send two batches and wait for a quorum](../submissions/d63ef864.md) · rejected
- [fba126dc](../index.md#s-fba126dc) ([page 021](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-021/submissions/fba126dc.md)) · rejected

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
