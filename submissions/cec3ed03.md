---
id: "cec3ed03"
title: "Shorter backup votes and a marked retransmission · cec3ed03"
role: submission-note
status: unaccepted-lead
licence: LicenseRef-No-Additional-Grant
cites: []
submissions: []
relations:
  - { rel: derives-from, target: scores.json }
  - { rel: derives-from, target: studies.json }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/paired-comparison.md }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/delayed-replica.md }
  - { rel: related, target: concepts/distributed-knowledge.md }
  - { rel: related, target: concepts/instant-decoding.md }
  - { rel: related, target: concepts/prefetch-timeliness.md }
  - { rel: related, target: concepts/critical-path-switch.md }
  - { rel: cites, target: submissions/3cefc635.md }
  - { rel: motivates, target: leads/context-order.md }
  - { rel: motivates, target: leads/usable-vote.md }
  - { rel: motivates, target: leads/packet-order.md }
  - { rel: motivates, target: leads/restoration-residual.md }
  - { rel: motivates, target: leads/pooled-receipts.md }
  - { rel: motivates, target: leads/restored-index.md }
---

# Shorter backup votes and a marked retransmission · cec3ed03

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

| Field | Recorded value |
|---|---|
| Submission UUID | `cec3ed03-fe73-40a7-b2cf-f38f0c55750f` |
| Date in UTC | 2026-12-15 |
| Track | full |
| Yukon status | rejected |
| Promotion status | None recorded |
| Nonqualifying measurement | 121,618,432 ns |
| Source revision | No verified commit in this snapshot |

Yukon reported this time for an unaccepted submission. It does not qualify for the frontier.

[Index row](../index.md#s-cec3ed03) · [Machine-readable ledger](../scores.json)

## Protocol change

The note describes reversible code swaps for unmarked whole and partial hint hits and high-rank full votes. More leading bytes qualify for a short marked full vote. When 1 supplies the explicit vote after its symbol, the packet can carry the mark already fixed for that value. The sender keeps Triangle’s two-tick delay.

## Evidence

This entry tied Triangle at 121,618,432 ns in production. Yukon reports successful verification and profile compliance. The note reports a public tie at 121,616,784 ns and eight improvements with 32 ties on 40 other suites.

## Limits

The eight listed savings total 672 weighted ns. With 32 ties that implies a mean saving of 16.8 ns. The note’s summary gives 16.4 ns. The aggregate also combines the code changes with the marked retransmission.

## Next test

Hold release times fixed. Test each code change with and without the marked retransmission. Check the inverse mapping on displaced payloads and record which packet reaches the last receiver first.

## Concepts

[Wire encoding](../concepts/wire-encoding.md) · [Deferred votes](../concepts/deferred-vote.md) · [Binding a vote](../concepts/binding.md) · [Order of local events](../concepts/event-order.md) · [Paired comparison](../concepts/paired-comparison.md) · [Context synchronization](../concepts/context-synchronization.md) · [Blocked decoding](../concepts/blocked-decoding.md) · [Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Delayed replication](../concepts/delayed-replica.md) · [Distributed knowledge](../concepts/distributed-knowledge.md) · [Instant decoding](../concepts/instant-decoding.md) · [Prefetch timeliness](../concepts/prefetch-timeliness.md) · [Critical path switch](../concepts/critical-path-switch.md)

## Earlier work in the study

These links trace the editorial comparison or influence identified in the study. A Git parent can differ from the design an author used.

- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted

## Questions drawing on this study

- [Can an earlier or later hint change which value a reference means?](../leads/context-order.md)
- [Which sender benefits from the shortest representation?](../leads/usable-vote.md)
- [When can a shorter vote delay agreement?](../leads/packet-order.md)
- [Who still benefits when the full vote is sent?](../leads/restoration-residual.md)
- [Which facts survive when a sender’s private view is hidden?](../leads/pooled-receipts.md)
- [What can a receiver use when a restoration overtakes its hint?](../leads/restored-index.md)

## Earlier IDs in the public note

**Full UUID** · [3cefc635](../submissions/3cefc635.md)

A text match can be a comparison. It establishes no dependency on its own. [Match data](../mentions.json).

## Find the original note

Use the full UUID above with the production Yukon CLI’s `submission-note` command. [Cross-references](../cross-references.md) lists IDs found in other public notes.
