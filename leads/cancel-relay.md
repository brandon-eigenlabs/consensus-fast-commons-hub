---
id: "cancel-relay"
title: "Which request must precede the first honest cancellation relay?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["simple-it", "signature-free-simplex"]
submissions: ["505094bd-b3fb-4253-8398-f8b06f015c7c", "3f2d46fd-41f6-42ed-98fc-6ac88bb94727"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: related, target: concepts/reliable-broadcast.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: negatives/cancel-overlap.md }
---

# Which request must precede the first honest cancellation relay?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Open proof obligation

An honest sender can sometimes relay a conclusion without having made an original request. Five endorsements and four original cancellation requests can coexist among seven identities if two senders are faulty.

## What to test

Give participants 0, 1, 2, 5 and 6 endorsements. Give participants 3 through 6 cancellation requests. Try a rule requiring four requests or three relays. Trace the earliest genuine relay and every later recipient.

## What the evidence must show

State separate predicates for making and repeating a request. For every recovery path identify exactly what follows from seeing three relays and what additional evidence forces a compatible value.

## When to stop

Stop if a cancellation step can discard the only compatible candidate while a five-person commitment is still possible.

## Known limitations

- [Four cancellation requests can coexist with five endorsements](../negatives/cancel-overlap.md)

## Related submissions

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [3f2d46fd · Let the last two participants report early](../submissions/3f2d46fd.md) · rejected

## Research to consult

- [Simple-IT: Practical Low-Latency Signature-Free BFT Consensus](../papers.md#simple-it) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/simple-it.md) (2026)
- [Simple and Fast Signature-Free Blockchain Consensus](../papers.md#signature-free-simplex) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/signature-free-simplex.md) (2026)

## Concepts

[Relay thresholds](../concepts/relay-threshold.md) · [Reliable broadcast](../concepts/reliable-broadcast.md) · [Binding a vote](../concepts/binding.md) · [Neutral reports](../concepts/neutral-report.md) · [Causal paths](../concepts/causal-paths.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Research question register](../data/leads.json)
