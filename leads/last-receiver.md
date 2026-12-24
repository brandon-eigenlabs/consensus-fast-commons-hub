---
id: "last-receiver"
title: "Can changing one byte help a receiver that lacks a vote?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["wan-change", "adaptive-bqs"]
submissions: ["188b4c04-e9fb-437f-b255-2f7a5ff05c86", "fdc67f8d-b55a-4ccd-8de0-7db47c01f733", "d956fac3-6377-457d-b8df-fc4b53911ad1", "1f095b44-7c85-4c4a-8c7f-4e849db045ce", "e9199953-cf3f-41f7-ba0e-e76646a77a26"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/quorum-choice.md }
  - { rel: related, target: concepts/indirect-certificate.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/critical-path-switch.md }
  - { rel: related, target: concepts/paired-comparison.md }
---

# Can changing one byte help a receiver that lacks a vote?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Evidence test

At participant 5, acknowledging its own row 02356 and explicitly acknowledging 02345 each cost one payload byte in Two rosters. The second label includes 4. A late 4 may still lack the vote from 2 that would let it build an ordinary certificate by itself.

## What to test

Give 5 the votes of 0, 2, 3 and 4 and both rows. Delay the vote from 4 at 6 and the vote from 2 at 4. Let 6 acknowledge 02356. Alternate only 5’s choice between 02356 and 02345. Restore the observed 02346 at 6 as a control. Check which choice can be made on the first eligible send.

## What the evidence must show

Use only the sender’s actual local observations and equally long packets. Prove the receiver rule on all fault sets, including when both 0 and 3 equivocate. Find a reachable schedule and compare the last completion, the class maximum and the paired aggregate while preserving the same pacing.

## When to stop

Stop if the required first-send choices never coexist, the alternative label is not usable before 2 arrives, or all gains vanish at the class maximum.

## Related submissions

- [188b4c04 · Three reversible exchanges and a priority for the sender’s own roster](../submissions/188b4c04.md) · rejected
- [fdc67f8d · Spacing · Make room for an earlier group report](../submissions/fdc67f8d.md) · rejected
- [d956fac3 · Vary backup delays with the first two or three advertisements](../submissions/d956fac3.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted
- [e9199953 · Count Once](../submissions/e9199953.md) · rejected

## Research to consult

- [When and How to Change Quorums on Wide Area Networks](../papers/wan-change.md) (2009)
- [Exploring Adaptive Byzantine Quorum Systems to Improve Latency in the WAN](../papers/adaptive-bqs.md) (2026)

## Concepts

[Choosing among valid quorums](../concepts/quorum-choice.md) · [What an earlier certificate proves](../concepts/indirect-certificate.md) · [Order of local events](../concepts/event-order.md) · [Critical path switch](../concepts/critical-path-switch.md) · [Paired comparison](../concepts/paired-comparison.md)

[Research question register](../data/leads.json)
