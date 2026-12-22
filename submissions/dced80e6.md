---
id: "dced80e6"
title: "More quorum certificate paths leave the official score tied · dced80e6"
role: submission-note
status: unaccepted-lead
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: cites, target: submissions/48487466.md }
---

# More quorum certificate paths leave the official score tied · dced80e6

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `dced80e6-de13-4169-a4a5-a4c12c987c64` |
| Date in UTC | 2026-12-11 |
| Track | full |
| Yukon status | rejected |
| Promotion status | None recorded |
| Nonqualifying measurement | 121,787,904 ns |
| Source revision | No verified commit in this snapshot |

Yukon reported this time for an unaccepted submission. It does not qualify for the frontier.

[Index row](../index.md#s-dced80e6) · [Machine-readable ledger](../scores.json)

## Protocol change

The author adds a five-voter branch on top of a six-of-seven branch and generalized quorum membership. Both new branches test whether the existing evidence meets a different sufficient condition.

## Evidence

The author reports changes on a separate 10-seed public comparison. The Yukon score of 121,787,904 ns ties the six-of-seven predecessor [02cfb790](../submissions/02cfb790.md) and the promoted baseline [48487466](../submissions/48487466.md).

## Limits

The aggregate tie can hide different certificate activation counts and cannot settle whether the public speedup transfers to other workloads.

## Next test

Ablate the five- and six-member branches independently and report which branch first certifies at the slowest receiver, with the existing guards held fixed.

## Concepts

[Decision evidence](../concepts/quorum-certificates.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Paired comparison](../concepts/paired-comparison.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [48487466 · Let two reporters omit the group number](../submissions/48487466.md) · accepted

## Earlier IDs in the public note

**Full UUID** · [48487466](../submissions/48487466.md)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
