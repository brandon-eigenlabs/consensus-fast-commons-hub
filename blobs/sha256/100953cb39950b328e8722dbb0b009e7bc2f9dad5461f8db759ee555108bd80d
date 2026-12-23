---
id: "late-upgrade"
title: "What survives an acknowledgment delivered out of order?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["vantage", "bchain"]
submissions: ["4629e43b-63c0-4669-bf3b-9926b899825b", "188b4c04-e9fb-437f-b255-2f7a5ff05c86", "218e05be-8593-4552-bcfc-244eb315b037", "01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c", "7b296f3c-cfe3-4ce5-b75f-139be50371b2", "c5470785-4962-4fda-90c8-df270d35c883"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/recipient-upgrade.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: negatives/same-signer.md }
  - { rel: related, target: negatives/restricted-timing.md }
---

# What survives an acknowledgment delivered out of order?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Evidence test

Only 6 can use the first acknowledgment from 3. The ordinary one may reach 5 first. Keeping just the first or last packet can lose usable evidence, while counting packets can turn four senders into an apparent five.

## What to test

At 5 and 6 vary the order of the two packets from 3. Deliver the last ordinary reply from another sender afterwards. Omit it on a second pass. Finally let 6 answer before it records its own commitment.

## What the evidence must show

Prove that every counted acknowledgment authorizes this recipient, value and group. Preserve ordinary evidence across reordering and preserve earlier receipts for recovery. Make every return include the receiver’s full commitment and five distinct identities.

## When to stop

Stop if an ineligible packet triggers a return, two packets from 3 fill two positions, or a late weaker packet can hide the ordinary reply when no further messages from 3 are due.

## Known limitations

- [Two packets from 3 fill only one position](../negatives/same-signer.md)
- [A faster answer in one trace can leave its entire class unchanged](../negatives/restricted-timing.md)

## Related submissions

- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [188b4c04 · Three reversible exchanges and a priority for the sender’s own roster](../submissions/188b4c04.md) · rejected
- [218e05be · Start the reserve vote as soon as the backup arrives](../submissions/218e05be.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [7b296f3c · An early reply that only the last voter may use](../submissions/7b296f3c.md) · rejected
- [c5470785 · Which reserve reports can share a certificate?](../submissions/c5470785.md) · rejected

## Research to consult

- [Vantage: Availability-Graded Broadcast for Signature-Free BFT](../papers/vantage.md) (2026)
- [BChain: Byzantine Replication with High Throughput and Embedded Reconfiguration](../papers/bchain.md) (2014)

## Concepts

[Who can use an upgraded reply](../concepts/recipient-upgrade.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Designated local voter](../concepts/designated-voter.md) · [Tentative acknowledgment](../concepts/tentative-ack.md) · [Local knowledge](../concepts/local-knowledge.md)

[Research question register](../data/leads.json)
