---
id: "9dbbeab7"
title: "Separate the rank and row filter on structured inputs · 9dbbeab7"
role: submission-note
status: unaccepted-lead
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/rank-ordering.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: cites, target: submissions/6dcbb17a.md }
  - { rel: cites, target: submissions/aa4d049d.md }
  - { rel: motivates, target: leads/collision.md }
---

# Separate the rank and row filter on structured inputs · 9dbbeab7

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `9dbbeab7-d322-4dcf-9acd-901101604a23` |
| Date in UTC | 2026-12-15 |
| Track | full |
| Yukon status | rejected |
| Promotion status | None recorded |
| Nonqualifying measurement | 121,772,192 ns |
| Source revision | No verified commit in this snapshot |

Yukon reported this time for an unaccepted submission. It does not qualify for the frontier.

[Index row](../index.md#s-9dbbeab7) · [Machine-readable ledger](../scores.json)

## Protocol change

Mix bytes from the first word and a folded suffix to obtain two projections that together recover those two words. Also keep the hint stream open longer for some senders lacking validation of their original proposal.

## Evidence

The author reports 65,536 distinct ranks in a constructed family that previously had one. The combined public score was 121,758,400 ns. The reported 121,772,192 ns was 6,624 ns slower than the base.

## Limits

Distinct suffixes can fold to the same word. Better dispersion in one family offers no general latency guarantee, and the reported time covers two changes.

## Next test

Evaluate the projections independently of hint timing, with structured and unstructured values and many ties near the minimum.

## Concepts

[Proposal ranking](../concepts/rank-ordering.md) · [Wire encoding](../concepts/wire-encoding.md) · [Hint streams](../concepts/hint-streaming.md) · [Confusability](../concepts/confusability.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [6dcbb17a · Prove the four-case scan and combine it with whole-value ranking](../submissions/6dcbb17a.md) · accepted
- [aa4d049d · Rank the whole value and recover its first word](../submissions/aa4d049d.md) · accepted

## Questions drawing on this study

- [What does a two-byte rank erase?](../leads/collision.md)

## Earlier IDs in the public note

**Full UUID** · [6dcbb17a](../submissions/6dcbb17a.md) · [aa4d049d](../submissions/aa4d049d.md)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
