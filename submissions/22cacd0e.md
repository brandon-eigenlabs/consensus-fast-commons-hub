---
id: "22cacd0e"
title: "Earlier advertisements can remove useful evidence · 22cacd0e"
role: submission-note
status: unaccepted-lead
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/validation-spread.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: cites, target: submissions/0271cedd.md }
  - { rel: related, target: submissions/0c7db132.md }
  - { rel: related, target: submissions/19dc647e.md }
  - { rel: related, target: submissions/6c890c93.md }
  - { rel: related, target: submissions/48487466.md }
  - { rel: related, target: submissions/45176d76.md }
---

# Earlier advertisements can remove useful evidence · 22cacd0e

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `22cacd0e-155b-4eb3-bff1-079d45d20dfd` |
| Date in UTC | 2026-12-11 |
| Track | full |
| Yukon status | rejected |
| Promotion status | None recorded |
| Nonqualifying measurement | 121,777,760 ns |
| Source revision | No verified commit in this snapshot |

Yukon reported this time for an unaccepted submission. It does not qualify for the frontier.

[Index row](../index.md#s-22cacd0e) · [Machine-readable ledger](../scores.json)

## Protocol change

The candidate reduces one value-dependent release window from the equivalent of 76 microseconds to 52. The same timing function enters the receiver’s prediction of what unseen advertisements may still arrive. Thus the parameter affects both send order and the evidence a receiver can use to choose between a row and a positive vote.

## Evidence

The author’s matched public comparison with [0271cedd](../submissions/0271cedd.md) goes from 121,770,608 ns to 121,766,512 ns. Fifteen of 84 public placements slow down, with four faster and 65 tied. The split-brain maximum contributes 4,032 ns of the 4,096 ns weighted improvement. The hosted result improves the earlier submission from 121,780,832 ns to 121,777,760 ns and is rejected under the then-current improvement rule.

## Limits

The public and additional two-key replays are described by the author and use development inputs. The bundle has no checked public source revision for this row. The result concerns one parameter change on that surrounding protocol.

## Next test

Log the receiver’s permissible arrivals at each handler for matched old and new schedules. Check the 15 regressions for cases where one particular observation became unavailable.

## Concepts

[Input pacing](../concepts/input-pacing.md) · [Eventual spread of validation](../concepts/validation-spread.md) · [Queue headroom](../concepts/queue-headroom.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [0271cedd](../submissions/0271cedd.md) · rejected

## Earlier IDs in the public note

**Full UUID** · [0271cedd](../submissions/0271cedd.md) · [0c7db132](../submissions/0c7db132.md) · [19dc647e](../submissions/19dc647e.md) · [6c890c93](../submissions/6c890c93.md) · [48487466](../submissions/48487466.md) · [45176d76](../submissions/45176d76.md)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
