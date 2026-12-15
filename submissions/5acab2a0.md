---
id: "5acab2a0"
title: "Nominate early enough to reuse a short vote · 5acab2a0"
role: submission-note
status: unaccepted-lead
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/hint-streaming.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: cites, target: submissions/7a2ce48d.md }
  - { rel: cites, target: submissions/214b77e5.md }
  - { rel: cites, target: submissions/30d31164.md }
  - { rel: motivates, target: leads/paired-tail.md }
  - { rel: motivates, target: leads/omitted-peer-evidence.md }
  - { rel: related, target: submissions/d63ef864.md }
  - { rel: related, target: submissions/28c427b2.md }
  - { rel: related, target: submissions/1bc7fde5.md }
---

# Nominate early enough to reuse a short vote · 5acab2a0

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `5acab2a0-2cad-4bf6-a136-4f20b17ef478` |
| Date in UTC | 2026-12-14 |
| Track | full |
| Yukon status | rejected |
| Promotion status | None recorded |
| Nonqualifying measurement | 121,776,464 ns |
| Source revision | No verified commit in this snapshot |

Yukon reported this time for an unaccepted submission. It does not qualify for the frontier.

[Index row](../index.md#s-5acab2a0) · [Machine-readable ledger](../scores.json)

## Protocol change

The note describes an immutable nomination starting from two eligible advertisements. It checks for smaller unannounced values and cases where the sender could already cast a short own vote. Sending later can occupy the same uplink as the vote.

## Evidence

The author reports a public tie with the previous variant despite 13 improved, 8 slower and 63 unchanged executions. The reported time was 6,608 ns slower than [7a2ce48d](../submissions/7a2ce48d.md).

## Limits

A change away from a mode maximum can disappear entirely in the score. The note’s execution counts describe one workload.

## Next test

For every paired outcome retain the last finisher, how many of its messages were pending and whether the change altered the maximum over pairs.

## Concepts

[Hint streams](../concepts/hint-streaming.md) · [Paired comparison](../concepts/paired-comparison.md) · [Progress estimation](../concepts/progress-estimation.md) · [Side information](../concepts/side-information.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [7a2ce48d · Name a provisional roster before all five inputs arrive](../submissions/7a2ce48d.md) · rejected
- [214b77e5 · Vote and row thresholds ask different questions](../submissions/214b77e5.md) · rejected
- [30d31164 · Skip a nomination that already has a short reference](../submissions/30d31164.md) · accepted

## Questions drawing on this study

- [When does a lower mean hide more slow cases?](../leads/paired-tail.md)
- [What evidence replaces the sixth peer’s response?](../leads/omitted-peer-evidence.md)

## Earlier IDs in the public note

**Full UUID** · [7a2ce48d](../submissions/7a2ce48d.md) · [30d31164](../submissions/30d31164.md) · [d63ef864](../submissions/d63ef864.md) · [28c427b2](../submissions/28c427b2.md) · [1bc7fde5](../submissions/1bc7fde5.md) · [214b77e5](../submissions/214b77e5.md)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
