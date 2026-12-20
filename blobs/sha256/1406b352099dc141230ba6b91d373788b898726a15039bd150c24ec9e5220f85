---
id: "identify-relay"
title: "Must a receiver identify the honest relay?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["bracha-dolev", "sequence", "disjoint-belief", "fire"]
submissions: ["dd0de7e3-4ac4-4216-86cf-81e3707a0e8e", "36d15460-c822-41a4-a07a-3b23262b03d1", "4629e43b-63c0-4669-bf3b-9926b899825b", "01d52cd0-c0ab-4ae4-9d09-38a56e1feb6c"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/implicit-evidence.md }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: negatives/fixed-relay.md }
---

# Must a receiver identify the honest relay?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Finite check and proof obligation

Three replies from distinct participants include someone honest when there are at most two faults. A proof can choose that participant after fixing an execution. A receiver that names one sender in advance needs a stronger guarantee.

## What to test

Take three compact acknowledgments from 3, 4 and 5 at a receiver that has switched to x. In turn make each of the three the only honest acknowledger. Check whether that sender’s mark, direct vote and acknowledgment still imply both required observations. Try moving the two observations to different senders.

## What the evidence must show

Under every admissible fault assignment, identify an honest source for each inference and justify that the observations concern the same value. Show why each other branch emitting the same payload either establishes the same facts or conflicts with the receiver’s evidence.

## When to stop

Stop if an inference names a particular honest sender without evidence, combines claims that can both come from faulty senders, or infers a marked sender from a compact acknowledgment alone.

## Known limitations

- [Three relays need not name a particular honest sender](../negatives/fixed-relay.md)

## Related submissions

- [dd0de7e3 · An empty acknowledgement still needs a value](../submissions/dd0de7e3.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted

## Research to consult

- [Practical Byzantine Reliable Broadcast on Partially Connected Networks](../papers.md#bracha-dolev) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bracha-dolev.md) (2021)
- [A Little Knowledge Goes a Long Way: Knowledge-Based Derivations and Correctness Proofs for a Family of Protocols](../papers.md#sequence) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/sequence.md) (1992)
- [A Sufficient Condition for Gaining Belief in Byzantine Fault-Tolerant Distributed Systems](../papers.md#disjoint-belief) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/disjoint-belief.md) (2023)
- [Fire!](../papers.md#fire) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fire.md) (2021)

## Concepts

[Evidence from a sender’s choice of message](../concepts/implicit-evidence.md) · [Relay thresholds](../concepts/relay-threshold.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Local knowledge](../concepts/local-knowledge.md) · [Evidence of receipt](../concepts/receipt-evidence.md)

[Research question register](../data/leads.json)
