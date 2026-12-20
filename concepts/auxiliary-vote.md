---
id: "auxiliary-vote"
title: "Auxiliary vote"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["auxiliary-views"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: hidden.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/common-coin.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: motivates, target: leads/one-more-backer.md }
  - { rel: motivates, target: leads/pooled-receipts.md }
  - { rel: related, target: negatives/witness-count.md }
---

# Auxiliary vote

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

An extra vote can restrict the values that another process must consider. In a binary agreement round, one genuine shared sender can force its bit into another receiver’s view, even if the second receiver sees both bits. State what the sender checked and whether the message names a value, references one or leaves it unresolved.

## Check the assumption

A shared honest sender carries one vote into both views. What other values can the second view still contain?

[What remains true when the vote is still hidden?](../hidden.md)

## Questions to investigate

- [What can a disagreement prove when only two supporters remain?](../leads/one-more-backer.md)
- [Which facts survive when a sender’s private view is hidden?](../leads/pooled-receipts.md)

## Counterexamples and limits

- [A vote for the backup cannot supply a third supporter of the primary](../negatives/witness-count.md)

## Submission studies

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Papers

- [Two More Algorithms for Randomized Signature-Free Asynchronous Binary Byzantine Consensus with t < n/3 and O(n²) Messages and O(1) Round Expected Termination](../papers.md#auxiliary-views) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/auxiliary-views.md) (2020)

## Nearby concepts

[Quorum intersection](../concepts/quorum-intersection.md) · [Binding a vote](../concepts/binding.md) · [Common randomness](../concepts/common-coin.md) · [Deferred votes](../concepts/deferred-vote.md) · [Evidence of receipt](../concepts/receipt-evidence.md)
