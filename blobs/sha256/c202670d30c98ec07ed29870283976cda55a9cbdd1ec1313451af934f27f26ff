---
id: "restoration-residual"
title: "Who still benefits when the full vote is sent?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["delayed-replication", "bandwidth-headroom", "incast-jitter"]
submissions: ["cec3ed03-fe73-40a7-b2cf-f38f0c55750f", "42bb3623-0ead-41f8-bd32-4a9987f2c884", "01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c", "531e11b1-bad0-41b4-888e-9cf5fbbe8d31", "188b4c04-e9fb-437f-b255-2f7a5ff05c86", "1f095b44-7c85-4c4a-8c7f-4e849db045ce"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/delayed-replica.md }
  - { rel: related, target: concepts/queue-headroom.md }
  - { rel: related, target: concepts/incast.md }
  - { rel: related, target: concepts/delayed-correction.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/paired-comparison.md }
---

# Who still benefits when the full vote is sent?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Conditional timing experiment

A later full vote races with a reference or other evidence that may already have resolved the wait. A recipient that was waiting at the start can finish before the full vote reaches it. Extra packets can also delay a different receiver’s critical acknowledgment.

## What to test

Try a fixed release after two, three and four local callbacks. At the release event separate recipients already able to proceed from those still waiting. In a paired replay track when each could first count the vote, what other evidence became available, how much queue work the extra packet added and the four behavior maxima. Include recipients outside the waiting set in the final score.

## What the evidence must show

Use receiver state only in offline analysis unless the sender has authenticated feedback. Preserve every terminal disclosure and eventual delivery obligation. A reference and a full marked vote can have different effects, so compare first usable evidence under the same rule before measuring changes to the rule.

## When to stop

Stop if a proposed cancellation assumes the sender observes a remote completion, the analysis credits every delivered copy as a saved wait, or recovery still requires an omitted packet.

## Related submissions

- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected
- [42bb3623 · Packed · Shorten whole references at three backups](../submissions/42bb3623.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [531e11b1 · A second pacing search and a second tie](../submissions/531e11b1.md) · rejected
- [188b4c04 · Three reversible exchanges and a priority for the sender’s own roster](../submissions/188b4c04.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Research to consult

- [Efficient Straggler Replication in Large-Scale Parallel Computing](../papers.md#delayed-replication) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/delayed-replication.md) (2019)
- [Less Is More: Trading a Little Bandwidth for Ultra-Low Latency in the Data Center](../papers.md#bandwidth-headroom) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bandwidth-headroom.md) (2012)
- [Data Center TCP (DCTCP)](../papers.md#incast-jitter) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/incast-jitter.md) (2010)

## Concepts

[Delayed replication](../concepts/delayed-replica.md) · [Queue headroom](../concepts/queue-headroom.md) · [Incast](../concepts/incast.md) · [Delayed correction](../concepts/delayed-correction.md) · [Deferred votes](../concepts/deferred-vote.md) · [Paired comparison](../concepts/paired-comparison.md)

[Research question register](../data/leads.json)
