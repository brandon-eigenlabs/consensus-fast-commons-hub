---
id: "ce8bb71a"
title: "Bundle one hop’s messages by recipient · ce8bb71a"
role: submission-note
status: unaccepted-lead
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: cites, target: submissions/b72b769c.md }
---

# Bundle one hop’s messages by recipient · ce8bb71a

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `ce8bb71a-2257-461b-bc68-84f88fa0d5ac` |
| Date in UTC | 2026-12-18 |
| Track | full |
| Yukon status | rejected |
| Promotion status | None recorded |
| Nonqualifying measurement | 121,615,536 ns |
| Source revision | No verified commit in this snapshot |

Yukon reported this time for an unaccepted submission. It does not qualify for the frontier.

[Index row](../index.md#s-ce8bb71a) · [Machine-readable ledger](../scores.json)

## Protocol change

The note proposes grouping the logical messages of one protocol hop into a single datagram for each peer. This lowers the number of per-datagram charges when several messages are already eligible together. The main cost to check is whether the earliest message becomes available later as the bundle fills.

## Evidence

The note identifies Bundle.lean, the send-path adjustment in Protocol.lean and the certificate updates in Proofs.lean. It reports a verified development run with 84 executions and a weighted score of 121,615,504 ns. The hosted score was 121,615,536 ns, tied with the cited predecessor [b72b769c](../submissions/b72b769c.md) and rejected.

## Limits

The author reports a complete public replay. The Hub has no independently digest-matched source for the candidate and no matched evidence isolating its gain against the predecessor. Under simulated costs, datagram overhead and handler costs can differ from a real network.

## Next test

On the same public inputs, log datagram count, arrival of the first contained message and processing order. Compare immediate single sends, bundles of already eligible messages and bundles that wait to fill.

## Concepts

[Wire encoding](../concepts/wire-encoding.md) · [Queue headroom](../concepts/queue-headroom.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [b72b769c · Empty acknowledgment and an earlier row](../submissions/b72b769c.md) · accepted

## Earlier IDs in the public note

**Full UUID** · [b72b769c](../submissions/b72b769c.md)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
