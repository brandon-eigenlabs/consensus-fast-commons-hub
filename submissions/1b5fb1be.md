---
id: "1b5fb1be"
title: "A checkpoint shortcut ties the public score and loses a withholding replay · 1b5fb1be"
role: submission-note
status: unaccepted-lead
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/required-vote.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: cites, target: submissions/f0068157.md }
---

# A checkpoint shortcut ties the public score and loses a withholding replay · 1b5fb1be

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `1b5fb1be-2a50-472f-a0ac-739e3eee9c86` |
| Date in UTC | 2026-12-18 |
| Track | full |
| Yukon status | rejected |
| Promotion status | None recorded |
| Nonqualifying measurement | 121,615,488 ns |
| Source revision | No verified commit in this snapshot |

Yukon reported this time for an unaccepted submission. It does not qualify for the frontier.

[Index row](../index.md#s-1b5fb1be) · [Machine-readable ledger](../scores.json)

## Protocol change

The submitted candidate combines an earlier opening with a changed preference for proceeding on ordinary votes. During development the author also tested letting a participant vote from the first two advertisements without the existing checkpoint. This shortcut can free a handler in one schedule while making the backup path wait in another.

## Evidence

The note’s validation section reports 121,615,440 ns on the public grader both for the submitted candidate and for the discarded shortcut. The shortcut reportedly took 1,253,223,660 ns on one withholding placement at public seed 7789. In a later 40-seed replay of the submitted candidate, two weighted scores improved, 35 tied and three rose. Yukon gives the submitted candidate and reference [f0068157](../submissions/f0068157.md) the same 121,615,488 ns score and marks the candidate rejected.

## Limits

The large replay time belongs to the discarded shortcut, and the Hub did not reproduce it. The official receipt belongs only to the subsequently submitted candidate.

## Next test

Replay the reported placement with and without the checkpoint using exact source for each variant. Compare the first eligible vote and the time recovery first receives enough usable evidence.

## Concepts

[Input pacing](../concepts/input-pacing.md) · [Required explicit vote](../concepts/required-vote.md) · [Queue headroom](../concepts/queue-headroom.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [f0068157 · Restore the primary vote after observing competing evidence](../submissions/f0068157.md) · accepted

## Earlier IDs in the public note

**Full UUID** · [f0068157](../submissions/f0068157.md)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
