---
id: "delayed-correction"
title: "Delayed correction"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["abstract-bft", "flutter"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: tentative.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/tentative-ack.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: motivates, target: leads/late-positive.md }
  - { rel: motivates, target: leads/restore-price.md }
  - { rel: related, target: negatives/empty-vote.md }
---

# Delayed correction

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A later message from an honest sender can arrive after a receiver has used an earlier message. Verify what would stay safe if that receiver never learned of the correction before returning.

## Check the assumption

Which decision could be final by the time a correction arrives?

[Can one early acknowledgment wait for the evidence?](../tentative.md)

## Questions to investigate

- [Can a late vote enable a return after recovery has begun?](../leads/late-positive.md)
- [Does saving a byte now make an explicit vote arrive too late?](../leads/restore-price.md)

## Counterexamples and limits

- [Saving one byte more often can raise the mean delay](../negatives/empty-vote.md)

## Submission studies

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Papers

- [The Next 700 BFT Protocols](../papers/abstract-bft.md) (2010)
- [Fast Byzantine Total Order Broadcast](../papers/flutter.md) (2026)

## Nearby concepts

[Order of local events](../concepts/event-order.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Tentative acknowledgment](../concepts/tentative-ack.md) · [Network assumptions](../concepts/network-assumptions.md)
