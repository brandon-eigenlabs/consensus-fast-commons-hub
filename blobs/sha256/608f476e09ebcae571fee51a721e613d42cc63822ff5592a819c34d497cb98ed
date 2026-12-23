---
id: "receipt-evidence"
title: "Evidence of receipt"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["cheap-paxos", "fire", "bythos", "frugal", "sequence", "bracha-dolev", "matching-set", "code-core", "qpack", "joint-views", "paxos-commit", "vantage", "bchain"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: voter.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/4629e43b.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/implicit-evidence.md }
  - { rel: related, target: concepts/context-synchronization.md }
  - { rel: related, target: concepts/distributed-knowledge.md }
  - { rel: related, target: concepts/auxiliary-vote.md }
  - { rel: related, target: concepts/instant-decoding.md }
  - { rel: related, target: concepts/recipient-upgrade.md }
  - { rel: motivates, target: leads/local-signer.md }
  - { rel: motivates, target: leads/vote-before-receipt.md }
  - { rel: motivates, target: leads/omitted-peer-evidence.md }
  - { rel: motivates, target: leads/identify-relay.md }
  - { rel: motivates, target: leads/context-order.md }
  - { rel: motivates, target: leads/packet-order.md }
  - { rel: motivates, target: leads/pooled-receipts.md }
  - { rel: motivates, target: leads/restored-index.md }
  - { rel: motivates, target: leads/late-upgrade.md }
  - { rel: related, target: negatives/same-signer.md }
  - { rel: related, target: negatives/restricted-timing.md }
  - { rel: related, target: negatives/service-order.md }
  - { rel: related, target: negatives/discarded-reference.md }
  - { rel: related, target: negatives/fixed-relay.md }
  - { rel: related, target: negatives/predict-sixth.md }
  - { rel: related, target: negatives/omit-voter.md }
  - { rel: related, target: negatives/trust-voter.md }
---

# Evidence of receipt

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A fact about which message an honest participant processed before a particular action. A send establishes that a packet existed. A later response may establish receipt of some packet from that sender. If the sender could equivocate, the proof must link the response to the particular value or label it needs.

## Check the assumption

If the same vote and acknowledgment arrive at 6 either way, how can 6 tell which one was available when 3 acted?

[Whose vote can change the meaning of a report?](../voter.md)

## Questions to investigate

- [Which participant can rely on its own vote?](../leads/local-signer.md)
- [Which packet arrived before the acknowledgment?](../leads/vote-before-receipt.md)
- [What evidence replaces the sixth peer’s response?](../leads/omitted-peer-evidence.md)
- [Must a receiver identify the honest relay?](../leads/identify-relay.md)

[All related entries in the concept index](../concepts.md#receipt-evidence)

## Counterexamples and limits

- [Two packets from 3 fill only one position](../negatives/same-signer.md)
- [A faster answer in one trace can leave its entire class unchanged](../negatives/restricted-timing.md)
- [Shortening a vote can delay the required acknowledgment](../negatives/service-order.md)
- [Repeating a packet may leave a vote unusable](../negatives/discarded-reference.md)
- [Three relays need not name a particular honest sender](../negatives/fixed-relay.md)

[All related entries in the concept index](../concepts.md#receipt-evidence)

## Submission studies

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted

## Papers

- [Cheap Paxos](../papers.md#cheap-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/cheap-paxos.md) (2004)
- [Fire!](../papers.md#fire) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fire.md) (2021)
- [Compositional Verification of Composite Byzantine Protocols](../papers.md#bythos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bythos.md) (2024)
- [Frugal Byzantine Computing](../papers.md#frugal) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/frugal.md) (2021)
- [A Little Knowledge Goes a Long Way: Knowledge-Based Derivations and Correctness Proofs for a Family of Protocols](../papers.md#sequence) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/sequence.md) (1992)

[All related entries in the concept index](../concepts.md#receipt-evidence)

## Nearby concepts

[Order of local events](../concepts/event-order.md) · [Causal paths](../concepts/causal-paths.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Evidence from a sender’s choice of message](../concepts/implicit-evidence.md) · [Context synchronization](../concepts/context-synchronization.md) · [Distributed knowledge](../concepts/distributed-knowledge.md) · [Auxiliary vote](../concepts/auxiliary-vote.md) · [Instant decoding](../concepts/instant-decoding.md) · [Who can use an upgraded reply](../concepts/recipient-upgrade.md)
