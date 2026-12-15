---
id: "1bc7fde5"
title: "Update three completion estimates as each message arrives · 1bc7fde5"
role: submission-note
status: unaccepted-lead
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/progress-estimation.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/input-pacing.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: cites, target: submissions/30d31164.md }
  - { rel: cites, target: submissions/d63ef864.md }
  - { rel: cites, target: submissions/28c427b2.md }
  - { rel: motivates, target: leads/useful-traffic.md }
---

# Update three completion estimates as each message arrives · 1bc7fde5

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `1bc7fde5-3ce1-4987-b105-33262339bf55` |
| Date in UTC | 2026-12-14 |
| Track | full |
| Yukon status | rejected |
| Promotion status | None recorded |
| Nonqualifying measurement | 121,775,776 ns |
| Source revision | No verified commit in this snapshot |

Yukon reported this time for an unaccepted submission. It does not qualify for the frontier.

[Index row](../index.md#s-1bc7fde5) · [Machine-readable ledger](../scores.json)

## Protocol change

The author keeps three earliest estimated finish times for the observed prefix. They allow up to zero, one or two shortened transmissions. A new observation updates this small dynamic program.

## Evidence

The reported time improved from the earlier bounded-slot result of 121,816,368 ns to 121,775,776 ns. The note describes an additional return to a different pacing schedule.

## Limits

A short delivery estimate concerns waiting. A delayed honest proposal can still arrive and must be compatible with the protocol’s evidence rules.

## Next test

Keep the arrival list fixed, then vary one handler cost and log every prefix where the streaming estimate changes the readiness decision.

## Concepts

[Progress estimation](../concepts/progress-estimation.md) · [Order of local events](../concepts/event-order.md) · [Input pacing](../concepts/input-pacing.md) · [Network assumptions](../concepts/network-assumptions.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [30d31164 · Skip a nomination that already has a short reference](../submissions/30d31164.md) · accepted
- [d63ef864 · Send two batches and wait for a quorum](../submissions/d63ef864.md) · rejected
- [28c427b2 · Move priority from frame length to bounded release work](../submissions/28c427b2.md) · rejected

## Questions drawing on this study

- [Which contested votes are worth delaying?](../leads/useful-traffic.md)

## Earlier IDs in the public note

**Full UUID** · [30d31164](../submissions/30d31164.md) · [d63ef864](../submissions/d63ef864.md) · [28c427b2](../submissions/28c427b2.md)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
