---
id: "fdc67f8d"
title: "Spacing · Make room for an earlier group report · fdc67f8d"
role: submission-note
status: unaccepted-lead
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: data/submissions.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/sensitivity-analysis.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/quorum-choice.md }
  - { rel: cites, target: submissions/42bb3623.md }
  - { rel: cites, target: submissions/01d52cd0.md }
  - { rel: cites, target: submissions/cec3ed03.md }
  - { rel: motivates, target: leads/hint-coupling.md }
  - { rel: motivates, target: leads/sensitivity-mixture.md }
  - { rel: motivates, target: leads/last-receiver.md }
  - { rel: related, target: submissions/4629e43b.md }
  - { rel: related, target: submissions/3cefc635.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/6e19a967.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/66b5ac53.md }
  - { rel: related, target: submissions/28602efb.md }
  - { rel: related, target: submissions/aa4d049d.md }
  - { rel: related, target: submissions/e585fa7a.md }
  - { rel: related, target: submissions/3f2d46fd.md }
  - { rel: related, target: submissions/dd0de7e3.md }
  - { rel: related, target: submissions/48487466.md }
  - { rel: related, target: submissions/45176d76.md }
  - { rel: related, target: submissions/69b6e091.md }
  - { rel: related, target: submissions/418b1908.md }
  - { rel: related, target: submissions/d956fac3.md }
  - { rel: related, target: submissions/62127452.md }
  - { rel: related, target: submissions/6dcbb17a.md }
  - { rel: related, target: submissions/63a94a20.md }
  - { rel: related, target: submissions/597055b7.md }
  - { rel: related, target: submissions/a9f60be6.md }
  - { rel: related, target: submissions/8fabf5dd.md }
  - { rel: related, target: submissions/19dc647e.md }
  - { rel: related, target: submissions/ee64fa09.md }
  - { rel: related, target: index.md }
  - { rel: related, target: mentions.json }
---

# Spacing · Make room for an earlier group report · fdc67f8d

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `fdc67f8d-b55a-4ccd-8de0-7db47c01f733` |
| Date in UTC | 2026-12-16 |
| Track | full |
| Yukon status | rejected |
| Promotion status | None recorded |
| Nonqualifying measurement | 121,618,368 ns |
| Public source commit | [4473400461de0c0113a9bbde9efc47795ee71506](https://github.com/Layr-Labs/consensus-fast-public/commit/4473400461de0c0113a9bbde9efc47795ee71506) (off-branch archive, availability may change) |

Yukon reported this time for an unaccepted submission. It does not qualify for the frontier.

[Index row](../index.md#s-fdc67f8d) · [Machine-readable ledger](../scores.json) · [Dependency record](../data/submissions.json)

## Protocol change

At participant 2 an advertisement from 1 before a local checkpoint can justify a neutral report. Participant 4 gets an earlier first hint. Later hints restore two references and the opening releases and padding change. Participant 2 moves its empty packet from a vote to an acknowledgment. Participant 5 can use the empty packet for a report.

## Evidence

Yukon verified this entry at 121,618,368 ns, level with Relay. On the public run it beat Relay by 176 ns. The accompanying model checks 14,000 paired suites across three distributions of validation order.

## Limits

The editor’s account submitted this run. See Editor participation in the submission index. A wider checkpoint margin does not protect every queue. A separate stress test finds more misses under one-byte width changes and fewer misses under 500 ns release changes than an earlier timing choice. The stress test has a reporting horizon of 154 ms and omits general recovery.

## Next test

Hold the release settings fixed, then vary the weight assigned to packet width changes. Record the first changed vote and the last honest decision separately.

## Concepts

[Input pacing](../concepts/input-pacing.md) · [Timing margin](../concepts/timing-margin.md) · [Sensitivity analysis](../concepts/sensitivity-analysis.md) · [Order of local events](../concepts/event-order.md) · [Queue headroom](../concepts/queue-headroom.md) · [Hint streams](../concepts/hint-streaming.md) · [Paired comparison](../concepts/paired-comparison.md) · [Wire encoding](../concepts/wire-encoding.md) · [Choosing among valid quorums](../concepts/quorum-choice.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [42bb3623 · Packed · Shorten whole references at three backups](../submissions/42bb3623.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected

## Questions drawing on this study

- [Can two faster hint schedules slow each other down?](../leads/hint-coupling.md)
- [When does a different mix of timing errors reverse the ranking?](../leads/sensitivity-mixture.md)
- [Can changing one byte help a receiver that lacks a vote?](../leads/last-receiver.md)

## Earlier IDs in the public note

**Full UUID** · [42bb3623](../submissions/42bb3623.md)

**Eight-character reference** · [01d52cd0](../submissions/01d52cd0.md) · [4629e43b](../submissions/4629e43b.md) · [3cefc635](../submissions/3cefc635.md) · [36d15460](../submissions/36d15460.md) · [505094bd](../submissions/505094bd.md) · [6e19a967](../submissions/6e19a967.md) · [b5dd9db7](../submissions/b5dd9db7.md) · [66b5ac53](../submissions/66b5ac53.md) · [28602efb](../submissions/28602efb.md) · [aa4d049d](../submissions/aa4d049d.md) · [cec3ed03](../submissions/cec3ed03.md) · [e585fa7a](../submissions/e585fa7a.md) · [3f2d46fd](../submissions/3f2d46fd.md) · [dd0de7e3](../submissions/dd0de7e3.md) · [48487466](../submissions/48487466.md) · [45176d76](../submissions/45176d76.md) · [69b6e091](../submissions/69b6e091.md) · [418b1908](../submissions/418b1908.md) · [d956fac3](../submissions/d956fac3.md) · [62127452](../submissions/62127452.md) · [6dcbb17a](../submissions/6dcbb17a.md) · [63a94a20](../submissions/63a94a20.md) · [597055b7](../submissions/597055b7.md) · [a9f60be6](../submissions/a9f60be6.md) · [8fabf5dd](../submissions/8fabf5dd.md) · [19dc647e](../submissions/19dc647e.md) · [ee64fa09](../submissions/ee64fa09.md) · [c86367bb](../index.md#s-c86367bb)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
