---
id: "implicit-evidence"
title: "Evidence from a sender’s choice of message"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["sequence", "knowledge-programs", "bracha-dolev", "paxos-commit"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: relay-reading.md }
  - { rel: related, target: submissions/dd0de7e3.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/4629e43b.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: submissions/5f1f4099.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: related, target: concepts/distributed-knowledge.md }
  - { rel: related, target: concepts/value-renaming.md }
  - { rel: motivates, target: leads/identify-relay.md }
  - { rel: related, target: negatives/fixed-relay.md }
---

# Evidence from a sender’s choice of message

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

An honest sender may use a short message only after a local check. A receiver can infer the checked fact if it rules out every other honest way to send the same message. A Byzantine sender can ignore the check. A proof that at least one sender was honest may suffice even if the receiver cannot identify that sender.

## Check the assumption

Which honest code paths can produce the same acknowledgment and what must all those senders have checked?

[How much can an acknowledgment tell us?](../relay-reading.md)

## Questions to investigate

- [Must a receiver identify the honest relay?](../leads/identify-relay.md)

## Counterexamples and limits

- [Three relays need not name a particular honest sender](../negatives/fixed-relay.md)

## Submission studies

- [dd0de7e3 · An empty acknowledgement still needs a value](../submissions/dd0de7e3.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [5f1f4099 · Resolve a short candidate from the same sender's ballot](../submissions/5f1f4099.md) · accepted

## Papers

- [A Little Knowledge Goes a Long Way: Knowledge-Based Derivations and Correctness Proofs for a Family of Protocols](../papers.md#sequence) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/sequence.md) (1992)
- [Knowledge-Based Programs](../papers.md#knowledge-programs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/knowledge-programs.md) (1997)
- [Practical Byzantine Reliable Broadcast on Partially Connected Networks](../papers.md#bracha-dolev) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bracha-dolev.md) (2021)
- [Consensus on Transaction Commit](../papers.md#paxos-commit) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paxos-commit.md) (2006)

## Nearby concepts

[What an acknowledgment confirms](../concepts/ack-binding.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Local knowledge](../concepts/local-knowledge.md) · [Wire encoding](../concepts/wire-encoding.md) · [Relay thresholds](../concepts/relay-threshold.md) · [Distributed knowledge](../concepts/distributed-knowledge.md) · [Value renaming](../concepts/value-renaming.md)
