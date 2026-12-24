---
id: "quorum-choice"
title: "Choosing among valid quorums"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["adaptive-bqs", "wan-change"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: submissions/d956fac3.md }
  - { rel: related, target: submissions/188b4c04.md }
  - { rel: related, target: submissions/fdc67f8d.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: submissions/e9199953.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/indirect-certificate.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/critical-path-switch.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: motivates, target: leads/last-receiver.md }
---

# Choosing among valid quorums

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Several groups may meet the same local commitment rule. Choosing one can change what another receiver learns from the acknowledgment, even at the same packet length. Check the evidence available at the final receiver before comparing completion times.

## Questions to investigate

- [Can changing one byte help a receiver that lacks a vote?](../leads/last-receiver.md)

## Submission studies

- [d956fac3 · Vary backup delays with the first two or three advertisements](../submissions/d956fac3.md) · rejected
- [188b4c04 · Three reversible exchanges and a priority for the sender’s own roster](../submissions/188b4c04.md) · rejected
- [fdc67f8d · Spacing · Make room for an earlier group report](../submissions/fdc67f8d.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted
- [e9199953 · Count Once](../submissions/e9199953.md) · rejected

## Papers

- [Exploring Adaptive Byzantine Quorum Systems to Improve Latency in the WAN](../papers/adaptive-bqs.md) (2026)
- [When and How to Change Quorums on Wide Area Networks](../papers/wan-change.md) (2009)

## Nearby concepts

[Quorum families](../concepts/quorum-families.md) · [Reusing a group report](../concepts/row-reuse.md) · [What an earlier certificate proves](../concepts/indirect-certificate.md) · [Wire encoding](../concepts/wire-encoding.md) · [Critical path switch](../concepts/critical-path-switch.md) · [Order of local events](../concepts/event-order.md)
