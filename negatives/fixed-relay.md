---
id: "fixed-relay"
title: "Three relays need not name a particular honest sender"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["bracha-dolev", "sequence", "disjoint-belief", "fire"]
submissions: []
relations:
  - { rel: derives-from, target: relay-facts.md }
  - { rel: derives-from, target: relay-facts.json }
  - { rel: derives-from, target: three-relays.md }
  - { rel: motivates, target: leads/identify-relay.md }
  - { rel: related, target: concepts/implicit-evidence.md }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/receipt-evidence.md }
---

# Three relays need not name a particular honest sender

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Receiver 2 has compact acknowledgments from 3, 4 and 5. Some honest sender attests to the two local checks. Could it always be 3?

## Witness

Consider five contrary disclosures. There are three possible assignments in the exercise, each leaving a different honest member of the triple. A proof depending on the honesty of a fixed relay would exclude two possible histories.

## Scope

All honest senders able to produce the observed evidence must check both facts, or the proof needs a separate witness for each fact. This is an inference from the stated commitments and reporting rules.

## Check the argument

- [What if different relays checked different facts?](../relay-facts.md)
- [Supporting data · relay-facts.json](../relay-facts.json)
- [Why three replies suffice after a switch](../three-relays.md)

## What to try next

[Must a receiver identify the honest relay?](../leads/identify-relay.md)

## Background

- [Practical Byzantine Reliable Broadcast on Partially Connected Networks](../papers.md#bracha-dolev) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bracha-dolev.md) (2021)
- [A Little Knowledge Goes a Long Way: Knowledge-Based Derivations and Correctness Proofs for a Family of Protocols](../papers.md#sequence) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/sequence.md) (1992)
- [A Sufficient Condition for Gaining Belief in Byzantine Fault-Tolerant Distributed Systems](../papers.md#disjoint-belief) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/disjoint-belief.md) (2023)
- [Fire!](../papers.md#fire) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fire.md) (2021)

## Concepts

[Evidence from a sender’s choice of message](../concepts/implicit-evidence.md) · [Relay thresholds](../concepts/relay-threshold.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Local knowledge](../concepts/local-knowledge.md) · [Evidence of receipt](../concepts/receipt-evidence.md)
