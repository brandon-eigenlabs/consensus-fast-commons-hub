---
id: "restored-index"
title: "What can a receiver use when a restoration overtakes its hint?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["shared-cache", "instant-decode", "feedback-prefetch"]
submissions: ["42bb3623-0ead-41f8-bd32-4a9987f2c884", "cec3ed03-fe73-40a7-b2cf-f38f0c55750f", "b5dd9db7-f8e9-4a04-81da-9422fb9a6997", "01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c", "1f095b44-7c85-4c4a-8c7f-4e849db045ce"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/instant-decoding.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/receipt-evidence.md }
---

# What can a receiver use when a restoration overtakes its hint?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Message audit

An endorser can compare its own decoded index with a frozen vote and mark. A recipient of that index can still have an empty entry, a prefix of the value or a complete entry awaiting validation.

## What to test

Fix a positive vote x and the matching mark. Deliver the claim, an index, a complete hint and an independent explicit resend in different orders. Try a partial hint with two possible suffixes. Record the first callback at which the implementation can justify x and the first at which it may count the mark.

## What the evidence must show

Check the exact source, entry, value and mark on the sending path. At the receiver prove what is retained, whether a blocked message is retried and which later disclosure suffices if no retry happens. Include a receiver that saw another primary advertisement.

## When to stop

Stop if the argument needs the sender’s table at the receiver, a partial prefix admits another value, or progress relies on an unsupported retry.

## Related submissions

- [42bb3623 · Packed · Shorten whole references at three backups](../submissions/42bb3623.md) · rejected
- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected
- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Research to consult

- [A Protocol-Independent Technique for Eliminating Redundant Network Traffic](../papers/shared-cache.md) (2000)
- [On Throughput and Decoding Delay Performance of Instantly Decodable Network Coding](../papers/instant-decode.md) (2013)
- [Feedback Directed Prefetching: Improving the Performance and Bandwidth-Efficiency of Hardware Prefetchers](../papers/feedback-prefetch.md) (2007)

## Concepts

[Instant decoding](../concepts/instant-decoding.md) · [Deferred votes](../concepts/deferred-vote.md) · [Blocked decoding](../concepts/blocked-decoding.md) · [Context synchronization](../concepts/context-synchronization.md) · [Evidence of receipt](../concepts/receipt-evidence.md)

[Research question register](../data/leads.json)
