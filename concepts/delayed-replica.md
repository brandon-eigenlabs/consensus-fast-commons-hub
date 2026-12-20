---
id: "delayed-replica"
title: "Delayed replication"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["delayed-replication"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: timing-reading.md }
  - { rel: related, target: submissions/cec3ed03.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: submissions/42bb3623.md }
  - { rel: related, target: submissions/188b4c04.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/delayed-correction.md }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: motivates, target: leads/restoration-residual.md }
---

# Delayed replication

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Start another copy of unfinished work only after a chosen trigger. The original has already run until that trigger, so the comparison needs its remaining time conditional on still being unfinished. If the late message supplies extra evidence, account separately for recipients who needed that evidence and those who already had an equivalent route.

## Check the assumption

One receiver can use an early copy. Where could the same copy delay a needed reply?

[Which delays travel with the packet?](../timing-reading.md)

## Questions to investigate

- [Who still benefits when the full vote is sent?](../leads/restoration-residual.md)

## Submission studies

- [cec3ed03 · Shorter backup votes and a marked retransmission](../submissions/cec3ed03.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [42bb3623 · Packed · Shorten whole references at three backups](../submissions/42bb3623.md) · rejected
- [188b4c04 · Three reversible exchanges and a priority for the sender’s own roster](../submissions/188b4c04.md) · rejected

## Papers

- [Efficient Straggler Replication in Large-Scale Parallel Computing](../papers.md#delayed-replication) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/delayed-replication.md) (2019)

## Nearby concepts

[Deferred votes](../concepts/deferred-vote.md) · [Delayed correction](../concepts/delayed-correction.md) · [Context synchronization](../concepts/context-synchronization.md) · [Blocked decoding](../concepts/blocked-decoding.md) · [Timing margin](../concepts/timing-margin.md)
