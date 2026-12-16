---
id: "8fabf5dd"
title: "Find the minimum shared by candidate rows · 8fabf5dd"
role: submission-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: ["82c90169-1fc0-46fc-9785-6b2e23631461", "c1ae53ed-88a6-4616-b670-f41af5822375", "fd274d59-d076-4fdf-8eb9-0b1a71598acf"]
archived-submissions: ["7f7ed7cc-9f1a-4da7-b1c6-df44187b7644", "9dba939f-7c03-435b-986c-d9ec37876543", "bc736549-cc5a-4c95-83ef-26fa1298684e", "db339535-a471-44b6-be14-bda46ed260da", "e59893bc-9373-4672-a2e0-a7f6a8fbd579"]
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
  - { rel: related, target: mentions.json }
  - { rel: related, target: index.md }
  - { rel: related, target: submissions/README.md }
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

## Dependencies recorded by Yukon

The lineage dataset distinguishes declared dependencies from applied attribution. A listed dependency alone establishes no award.

- [7f7ed7cc](../index.md#s-7f7ed7cc) ([page 021](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-021/submissions/7f7ed7cc.md)) · accepted
- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted
- [9dba939f](../index.md#s-9dba939f) ([page 021](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-021/submissions/9dba939f.md)) · accepted
- [bc736549](../index.md#s-bc736549) ([page 021](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-021/submissions/bc736549.md)) · accepted
- [c1ae53ed · Deliver after every participant echoes](../submissions/c1ae53ed.md) · accepted
- [db339535](../index.md#s-db339535) ([page 021](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-021/submissions/db339535.md)) · accepted
- [e59893bc](../index.md#s-e59893bc) ([page 021](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-021/submissions/e59893bc.md)) · accepted
- [fd274d59 · Lock a candidate before reliable broadcast](../submissions/fd274d59.md) · accepted

## Questions drawing on this study

- [At which event does a single recovery value become inevitable?](../leads/binding-prefix.md)
- [How many correct coordinates must two receivers share?](../leads/coordinate-binding.md)
- [How much of a two-wave decision is fixed by three initial histories?](../leads/two-waves.md)

## Earlier IDs in the public note

**Eight-character reference** · [db339535](../index.md#s-db339535) · [bb87fa51](../index.md#s-bb87fa51) · [7f7ed7cc](../index.md#s-7f7ed7cc) · [bc736549](../index.md#s-bc736549) · [c1ae53ed](../submissions/c1ae53ed.md) · [efad9306](../index.md#s-efad9306) · [e59893bc](../index.md#s-e59893bc) · [9dba939f](../index.md#s-9dba939f) · [82c90169](../submissions/82c90169.md) · [fd274d59](../submissions/fd274d59.md)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
