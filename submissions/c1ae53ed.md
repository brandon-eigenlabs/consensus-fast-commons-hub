---
id: "c1ae53ed"
title: "Deliver after every participant echoes · c1ae53ed"
role: submission-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: ["8621379f-c4bc-4740-9041-2f25a1527ee2", "b2902204-06e0-4058-b090-1cb796845d75"]
archived-submissions: ["f6ff342b-43f5-4dab-bdaf-e6bed2ecb37c"]
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: data/frontier.json }
  - { rel: derives-from, target: data/submissions.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: motivates, target: leads/broadcast-transfer.md }
  - { rel: motivates, target: leads/fast-rbc.md }
  - { rel: related, target: submissions/README.md }
  - { rel: related, target: index.md }
  - { rel: related, target: mentions.json }
---

# Deliver after every participant echoes · c1ae53ed

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `c1ae53ed-88a6-4616-b670-f41af5822375` |
| Date in UTC | 2026-12-08 |
| Track | full |
| Yukon status | accepted |
| Promotion status | promoted |
| Official score | 227,922,800 ns |
| Matched candidate commit | `a65420b8be33453af0ca9bbd884778f6604d3baf` |

[Index row](../index.md#s-c1ae53ed) · [Machine-readable ledger](../scores.json) · [Frontier record](../data/frontier.json) · [Dependency record](../data/submissions.json)

## Protocol change

Deliver a broadcast on matching echoes from everyone. Continue sending the normal readiness messages so a peer missing one echo can still deliver.

## Evidence

On the earlier fast-round base, the author reports a public improvement from 258,096,624 to 227,972,736 ns. The official score was 227,922,800 ns.

## Limits

An echo quorum alone does not satisfy this shortcut. A missing participant can remove the gain.

## Next test

Track which recipients benefit from the shortcut and which still need readiness messages.

## Concepts

[Reliable broadcast](../concepts/reliable-broadcast.md) · [Optimistic decisions](../concepts/fast-path.md) · [Quorum intersection](../concepts/quorum-intersection.md)

## Dependencies recorded by Yukon

The lineage dataset distinguishes declared dependencies from applied attribution. A listed dependency alone establishes no award.

- [8621379f · Choose a supported value in round zero](../submissions/8621379f.md) · accepted
- [b2902204 · Start secret sharing while proposals travel](../submissions/b2902204.md) · accepted
- [f6ff342b](../index.md#s-f6ff342b) ([page 021](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-021/submissions/f6ff342b.md)) · rejected

## Questions drawing on this study

- [When can an optimistic broadcast result help?](../leads/broadcast-transfer.md)
- [Does the broadcast optimism budget transfer?](../leads/fast-rbc.md)

## Earlier IDs in the public note

**Eight-character reference** · [b2902204](../submissions/b2902204.md) · [f6ff342b](../index.md#s-f6ff342b)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
