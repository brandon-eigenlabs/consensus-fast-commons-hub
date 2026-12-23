---
id: "tentative-ack"
title: "Tentative acknowledgment"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["abstract-bft", "vantage"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: tentative.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: related, target: concepts/delayed-correction.md }
  - { rel: related, target: concepts/conditional-denial.md }
  - { rel: related, target: concepts/recipient-upgrade.md }
  - { rel: motivates, target: leads/exact-ack-group.md }
  - { rel: motivates, target: leads/late-positive.md }
  - { rel: motivates, target: leads/two-options.md }
  - { rel: motivates, target: leads/late-upgrade.md }
  - { rel: related, target: negatives/one-clearance.md }
  - { rel: related, target: negatives/same-signer.md }
  - { rel: related, target: negatives/restricted-timing.md }
  - { rel: related, target: negatives/late-check.md }
---

# Tentative acknowledgment

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A sender acknowledges before all the evidence it would ordinarily require has arrived. A later correction can change its own view. Check whether another participant could already have returned using the first reply.

## Check the assumption

Can a receiver rule out a conflict by checking the deferred voter itself?

[Can one early acknowledgment wait for the evidence?](../tentative.md)

## Questions to investigate

- [What does requiring the same five senders rule out?](../leads/exact-ack-group.md)
- [Can a late vote enable a return after recovery has begun?](../leads/late-positive.md)
- [Can two recipients clear their options separately?](../leads/two-options.md)
- [What survives an acknowledgment delivered out of order?](../leads/late-upgrade.md)

## Counterexamples and limits

- [A release for 5 can leave an outstanding reply to 6](../negatives/one-clearance.md)
- [Two packets from 3 fill only one position](../negatives/same-signer.md)
- [A faster answer in one trace can leave its entire class unchanged](../negatives/restricted-timing.md)
- [Checking a deferred voter at the receiver can miss a disagreement at the sender](../negatives/late-check.md)

## Papers

- [The Next 700 BFT Protocols](../papers.md#abstract-bft) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/abstract-bft.md) (2010)
- [Vantage: Availability-Graded Broadcast for Signature-Free BFT](../papers/vantage.md) (2026)

## Nearby concepts

[What an acknowledgment confirms](../concepts/ack-binding.md) · [Deferred votes](../concepts/deferred-vote.md) · [Speculative replies](../concepts/speculative-replies.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Supporting group](../concepts/supporting-group.md) · [Delayed correction](../concepts/delayed-correction.md) · [When a negative reply counts](../concepts/conditional-denial.md) · [Who can use an upgraded reply](../concepts/recipient-upgrade.md)
