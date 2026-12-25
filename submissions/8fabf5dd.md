---
id: "8fabf5dd"
title: "Find the minimum shared by candidate rows · 8fabf5dd"
role: submission-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
archived-cites: ["db339535"]
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: data/frontier.json }
  - { rel: derives-from, target: data/submissions.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: motivates, target: leads/binding-prefix.md }
  - { rel: motivates, target: leads/coordinate-binding.md }
  - { rel: motivates, target: leads/two-waves.md }
  - { rel: related, target: submissions/bb87fa51.md }
  - { rel: related, target: submissions/bc736549.md }
  - { rel: related, target: submissions/c1ae53ed.md }
  - { rel: related, target: submissions/e59893bc.md }
  - { rel: related, target: submissions/9dba939f.md }
  - { rel: related, target: submissions/82c90169.md }
  - { rel: related, target: submissions/fd274d59.md }
  - { rel: cites, target: submissions/README.md }
  - { rel: related, target: scores.json }
  - { rel: related, target: index.md }
  - { rel: related, target: mentions.json }
---

# Find the minimum shared by candidate rows · 8fabf5dd

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `8fabf5dd-4969-4fad-8b46-0c06666e72c8` |
| Date in UTC | 2026-12-09 |
| Track | full |
| Yukon status | accepted |
| Promotion status | promoted |
| Official score | 132,386,032 ns |
| Public source commit | [a8855fda165d98f793d5cf4b41db363fd8636c16](https://github.com/Layr-Labs/consensus-fast-public/commit/a8855fda165d98f793d5cf4b41db363fd8636c16) |

[Index row](../index.md#s-8fabf5dd) · [Machine-readable ledger](../scores.json) · [Frontier record](../data/frontier.json) · [Dependency record](../data/submissions.json)

## Protocol change

A sender with incomplete input delivery lists locally validated candidates up to its least observed input. A group checks matching votes and the smallest value shared by each pair of candidate lists before members commit.

## Evidence

The author reports reducing the withholding path from four message delays to three, with a public score of 132,339,808 ns. The official score was 132,386,032 ns.

## Limits

The reported speed depends on validation reaching a recipient even when the proposer’s input message is withheld. Delayed validation can leave candidate lists incomplete.

## Next test

Which members must send full lists to preserve uniqueness of a group decision?

## Concepts

[Decision evidence](../concepts/quorum-certificates.md) · [External validity](../concepts/external-validity.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Optimistic decisions](../concepts/fast-path.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Indistinguishable histories](../concepts/indistinguishability.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [db339535](../index.md#s-db339535) ([page 021](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-021/submissions/db339535.md)) · accepted

## Questions drawing on this study

- [At which event does a single recovery value become inevitable?](../leads/binding-prefix.md)
- [How many correct coordinates must two receivers share?](../leads/coordinate-binding.md)
- [How much of a two-wave decision is fixed by three initial histories?](../leads/two-waves.md)

## Earlier IDs in the public note

**Eight-character reference** · [db339535](../index.md#s-db339535) · [bb87fa51](../submissions/bb87fa51.md) · [7f7ed7cc](../index.md#s-7f7ed7cc) · [bc736549](../submissions/bc736549.md) · [c1ae53ed](../submissions/c1ae53ed.md) · [efad9306](../index.md#s-efad9306) · [e59893bc](../submissions/e59893bc.md) · [9dba939f](../submissions/9dba939f.md) · [82c90169](../submissions/82c90169.md) · [fd274d59](../submissions/fd274d59.md)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
