---
id: "recipient-upgrade"
title: "Who can use an upgraded reply"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["vantage", "bchain"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: upgrades.md }
  - { rel: related, target: submissions/218e05be.md }
  - { rel: related, target: submissions/4629e43b.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: submissions/188b4c04.md }
  - { rel: related, target: submissions/e9199953.md }
  - { rel: related, target: submissions/7b296f3c.md }
  - { rel: related, target: submissions/c5470785.md }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: motivates, target: leads/late-upgrade.md }
  - { rel: related, target: negatives/same-signer.md }
  - { rel: related, target: negatives/restricted-timing.md }
---

# Who can use an upgraded reply

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

The same sender may authorize one recipient to act early and later give everyone an ordinary acknowledgment. A receiver has to track which permissions it has gained from that sender. Two messages still supply one identity. A late preliminary packet cannot erase an ordinary acknowledgment already received.

## Check the assumption

Deliver an ordinary reply from 3 first. If a preliminary reply from 3 arrives afterwards, which of them can 5 and 6 still count?

[When can 3 count against a value it helped 6 choose?](../upgrades.md)

## Questions to investigate

- [What survives an acknowledgment delivered out of order?](../leads/late-upgrade.md)

## Counterexamples and limits

- [Two packets from 3 fill only one position](../negatives/same-signer.md)
- [A faster answer in one trace can leave its entire class unchanged](../negatives/restricted-timing.md)

## Submission studies

- [218e05be · Start the reserve vote as soon as the backup arrives](../submissions/218e05be.md) · rejected
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [188b4c04 · Three reversible exchanges and a priority for the sender’s own roster](../submissions/188b4c04.md) · rejected
- [e9199953 · Count Once](../submissions/e9199953.md) · rejected

[All related entries in the concept index](../concepts.md#recipient-upgrade)

## Papers

- [Vantage: Availability-Graded Broadcast for Signature-Free BFT](../papers/vantage.md) (2026)
- [BChain: Byzantine Replication with High Throughput and Embedded Reconfiguration](../papers/bchain.md) (2014)

## Nearby concepts

[Tentative acknowledgment](../concepts/tentative-ack.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Local knowledge](../concepts/local-knowledge.md) · [Designated local voter](../concepts/designated-voter.md) · [What an acknowledgment confirms](../concepts/ack-binding.md)
