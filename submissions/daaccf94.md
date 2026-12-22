---
id: "daaccf94"
title: "A designated early proposal can cost much more than it saves · daaccf94"
role: submission-note
status: unaccepted-lead
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/early-stopping.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: cites, target: submissions/bddd5b60.md }
  - { rel: related, target: submissions/1e37d9d5.md }
  - { rel: related, target: mentions.json }
  - { rel: related, target: index.md }
---

# A designated early proposal can cost much more than it saves · daaccf94

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `daaccf94-26d1-4c38-8649-825299b1b787` |
| Date in UTC | 2026-12-10 |
| Track | full |
| Yukon status | rejected |
| Promotion status | None recorded |
| Nonqualifying measurement | 928,285,340 ns |
| Source revision | No verified commit in this snapshot |

Yukon reported this time for an unaccepted submission. It does not qualify for the frontier.

[Index row](../index.md#s-daaccf94) · [Machine-readable ledger](../scores.json)

## Protocol change

The candidate introduces a designated authenticated early proposal under its local validity checks, while retaining the ordinary recovery route. It compares this with the bounded-hint version that did not prefer that early proposal.

## Evidence

The public note names [bddd5b60](../submissions/bddd5b60.md) as the 121,824,912 ns control. The evaluation for this candidate was 928,285,340 ns.

## Limits

The reported time establishes a major regression for the submitted bundle. It does not identify whether a particular timeout, lost fast path or other critical delay accounts for it.

## Next test

Count successful early nomination paths and fallback entries under paired public inputs, then compare the first point of divergence.

## Concepts

[Early deciding and early stopping](../concepts/early-stopping.md) · [Fallback and locks](../concepts/fallback.md) · [Paired comparison](../concepts/paired-comparison.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [bddd5b60](../submissions/bddd5b60.md) · rejected

## Earlier IDs in the public note

**Full UUID** · [1e37d9d5](../submissions/1e37d9d5.md) · [bddd5b60](../submissions/bddd5b60.md) · [ee962d22](../index.md#s-ee962d22)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
