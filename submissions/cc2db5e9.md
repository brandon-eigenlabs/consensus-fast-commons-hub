---
id: "cc2db5e9"
title: "Use arrival order to issue a row before readiness · cc2db5e9"
role: submission-note
status: unaccepted-lead
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/validation-spread.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: cites, target: submissions/eebb8312.md }
---

# Use arrival order to issue a row before readiness · cc2db5e9

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `cc2db5e9-00b3-49f4-b7e3-e05e913bab2a` |
| Date in UTC | 2026-12-13 |
| Track | full |
| Yukon status | rejected |
| Promotion status | None recorded |
| Nonqualifying measurement | 121,770,016 ns |
| Source revision | No verified commit in this snapshot |

Yukon reported this time for an unaccepted submission. It does not qualify for the frontier.

[Index row](../index.md#s-cc2db5e9) · [Machine-readable ledger](../scores.json)

## Protocol change

The note builds a tentative roster from a monotone sequence of observed inputs. If the model rules out two unseen participants and finds no full compatible assignment allowing all missing senders to arrive later, it can send a row after three or four validated inputs. The ordinary five-input path remains available.

## Evidence

The author reports a public development change from 121,782,144 ns to 121,776,320 ns relative to [eebb8312](../submissions/eebb8312.md). Across 800 simulated seeds, 753 entered the main comparison, with 283 faster, six slower and 464 tied. The note also reports that adding single- or dual-node pre-nomination caused split-brain queue overflow in those tests. The hosted score tied [eebb8312](../submissions/eebb8312.md) at 121,770,016 ns and was rejected.

## Limits

The author’s model uses fixed service costs. The main sample excludes 47 seeds under its comparison rule, and the note’s empirical counts do not establish a general safety condition. The candidate has no checked public source pin here.

## Next test

Measure the early-row-only and early-row-plus-pre-nomination paths on matched public schedules, including all excluded seeds. Record precisely which row arrivals or handlers switch the slowest receiver.

## Concepts

[Eventual spread of validation](../concepts/validation-spread.md) · [Quorum families](../concepts/quorum-families.md) · [Queue headroom](../concepts/queue-headroom.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [eebb8312 · Make room for the remaining votes](../submissions/eebb8312.md) · accepted

## Earlier IDs in the public note

**Full UUID** · [eebb8312](../submissions/eebb8312.md)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
