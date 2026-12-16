---
id: "dd0de7e3"
title: "An empty acknowledgement still needs a value · dd0de7e3"
role: submission-note
status: verified
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: ["19dc647e-c1fa-41ad-aaec-07ba37a96291", "30d31164-2636-4644-8a1f-0498e138d754", "5be852ee-99df-4593-803e-662ae791aff5", "63a94a20-68a8-4fac-abdd-84d3865f2bd7", "68086856-ebaf-4beb-9b9d-329c88ee8e4e", "6dcbb17a-6a17-4aef-a532-6782a6b458e7", "aa4d049d-38d3-4573-bdc8-dea51f5007ec"]
archived-submissions: ["c86367bb-5657-486f-bce4-67502245ccad"]
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: data/frontier.json }
  - { rel: derives-from, target: data/submissions.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/implicit-evidence.md }
  - { rel: cites, target: submissions/ee64fa09.md }
  - { rel: cites, target: submissions/8fabf5dd.md }
  - { rel: motivates, target: leads/provisional-recovery.md }
  - { rel: motivates, target: leads/callback-order.md }
  - { rel: motivates, target: leads/priority-coverage.md }
  - { rel: motivates, target: leads/last-sender.md }
  - { rel: motivates, target: leads/frozen-cut.md }
  - { rel: motivates, target: leads/identify-relay.md }
  - { rel: related, target: submissions/README.md }
---

# An empty acknowledgement still needs a value · dd0de7e3

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `dd0de7e3-4ac4-4216-86cf-81e3707a0e8e` |
| Date in UTC | 2026-12-15 |
| Track | full |
| Yukon status | accepted |
| Promotion status | promoted |
| Official score | 121,664,224 ns |
| Public source commit | [ef7c67d9cf0655ac64707e60602a9e6918493e4f](https://github.com/Layr-Labs/consensus-fast-public/commit/ef7c67d9cf0655ac64707e60602a9e6918493e4f) |

[Index row](../index.md#s-dd0de7e3) · [Machine-readable ledger](../scores.json) · [Frontier record](../data/frontier.json) · [Dependency record](../data/submissions.json)

## Protocol change

An empty payload now represents an acknowledgement at every sender. Other uses of that payload move to explicit encodings. A receiver can check the value using the sender’s earlier report. Separately, a backup advertisement can provide a stopping point for a receiver that would otherwise wait for a local hint.

## Evidence

The score of 121,664,224 ns improved on the direct Git parent [5be852ee](../submissions/5be852ee.md) by 2,224 ns. The author’s public score was 121,651,168 ns. The much larger comparison in the original summary starts from [6dcbb17a](../submissions/6dcbb17a.md).

## Limits

The change includes both timing and interpretation of the empty payload. Agreement depends on the earlier authenticated evidence. A receiver that has only an acknowledgement cannot invent a value for that sender.

## Next test

Deliver the acknowledgement first. Vary the arrival of the vote, row or full state and check that the same sender contributes at most once to each required count.

## Concepts

[Wire encoding](../concepts/wire-encoding.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Optimistic decisions](../concepts/fast-path.md) · [Input pacing](../concepts/input-pacing.md) · [Timing margin](../concepts/timing-margin.md) · [Order of local events](../concepts/event-order.md) · [Message delays](../concepts/communication-depth.md) · [Local knowledge](../concepts/local-knowledge.md) · [Speculative replies](../concepts/speculative-replies.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Evidence from a sender’s choice of message](../concepts/implicit-evidence.md)

## Dependencies recorded by Yukon

The lineage dataset distinguishes declared dependencies from applied attribution. A listed dependency alone establishes no award.

- [19dc647e · Bring validated advertisements into the scored protocol](../submissions/19dc647e.md) · accepted
- [30d31164 · Skip a nomination that already has a short reference](../submissions/30d31164.md) · accepted
- [5be852ee · Let the backup advertisement mark the voting window](../submissions/5be852ee.md) · accepted
- [63a94a20 · Leave room for one frame between release times](../submissions/63a94a20.md) · accepted
- [68086856 · Widen the timing margin before choosing a backup](../submissions/68086856.md) · accepted
- [6dcbb17a · Prove the four-case scan and combine it with whole-value ranking](../submissions/6dcbb17a.md) · accepted
- [aa4d049d · Rank the whole value and recover its first word](../submissions/aa4d049d.md) · accepted
- [c86367bb](../index.md#s-c86367bb) ([page 021](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/wiki-021/submissions/c86367bb.md)) · accepted

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [ee64fa09 · Use a trailing vote or ping to time a preferred advertisement](../submissions/ee64fa09.md) · rejected
- [8fabf5dd · Find the minimum shared by candidate rows](../submissions/8fabf5dd.md) · accepted

## Questions drawing on this study

- [Can a revocable preference speed up a binding vote?](../leads/provisional-recovery.md)
- [Which events can a local checkpoint order?](../leads/callback-order.md)
- [When does a third sender help?](../leads/priority-coverage.md)
- [Can a receiver finish without a third message from one active sender?](../leads/last-sender.md)
- [What does a reply still permit its sender to do?](../leads/frozen-cut.md)
- [Must a receiver identify the honest relay?](../leads/identify-relay.md)

## Earlier IDs in the public note

**Full UUID** · [6dcbb17a](../submissions/6dcbb17a.md)

**Eight-character reference** · [ee64fa09](../submissions/ee64fa09.md) · [8fabf5dd](../submissions/8fabf5dd.md) · [19dc647e](../submissions/19dc647e.md) · [68086856](../submissions/68086856.md) · [5be852ee](../submissions/5be852ee.md)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
