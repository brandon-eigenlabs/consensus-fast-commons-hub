---
id: "conditional-denial"
title: "When a negative reply counts"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["sailfish", "basil"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: upgrades.md }
  - { rel: related, target: submissions/e585fa7a.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: submissions/e9199953.md }
  - { rel: related, target: submissions/7b296f3c.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: motivates, target: leads/two-options.md }
  - { rel: related, target: negatives/one-clearance.md }
---

# When a negative reply counts

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A participant can rule out its own ordinary commitment to x and still have helped someone else return x. Before counting its reply against x, check every permission it could have given. For each one, the issuer must have ruled it out or its intended recipient must have ruled out the commitment needed to use it.

## Check the assumption

At recovery, 3 rules out its own commitment and the reply to 5. Can an earlier reply to 6 still have helped produce a return?

[When can 3 count against a value it helped 6 choose?](../upgrades.md)

## Questions to investigate

- [Can two recipients clear their options separately?](../leads/two-options.md)

## Counterexamples and limits

- [A release for 5 can leave an outstanding reply to 6](../negatives/one-clearance.md)

## Submission studies

- [e585fa7a · Give 5 and 6 separate domains for a compact report](../submissions/e585fa7a.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted
- [e9199953 · Count Once](../submissions/e9199953.md) · rejected
- [7b296f3c · An early reply that only the last voter may use](../submissions/7b296f3c.md) · rejected

## Papers

- [Sailfish: Towards Improving the Latency of DAG-Based BFT](../papers/sailfish.md) (2025)
- [Basil: Breaking up BFT with ACID (transactions)](../papers/basil.md) (2021)

## Nearby concepts

[Refusals and contrary votes](../concepts/refusals.md) · [Tentative acknowledgment](../concepts/tentative-ack.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Retaining evidence across stages](../concepts/retained-evidence.md)
