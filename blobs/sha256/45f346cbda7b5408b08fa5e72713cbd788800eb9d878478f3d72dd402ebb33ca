---
id: "binding"
title: "Binding a vote"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["promise-equality", "finite-lossless", "minicast", "fast-tendermint", "basic-hotstuff", "bft-forensics", "signature-free-simplex", "it-hotstuff", "quorum-trees", "statistical-equality", "matching-set", "crusader-extension", "auxiliary-views", "mysticeti"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: binding.md }
  - { rel: related, target: submissions/a7704e29.md }
  - { rel: related, target: submissions/fe1de47f.md }
  - { rel: related, target: submissions/6e19a967.md }
  - { rel: related, target: submissions/ac2d77a2.md }
  - { rel: related, target: submissions/6cdb044e.md }
  - { rel: related, target: submissions/fb797c53.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/cec3ed03.md }
  - { rel: related, target: submissions/62127452.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/ack-binding.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/joint-binding.md }
  - { rel: related, target: concepts/singleton-preimage.md }
  - { rel: related, target: concepts/auxiliary-vote.md }
  - { rel: related, target: concepts/indirect-certificate.md }
  - { rel: motivates, target: leads/final-code.md }
  - { rel: motivates, target: leads/after-output.md }
  - { rel: motivates, target: leads/symbolic-vote.md }
  - { rel: motivates, target: leads/switch-ack-binding.md }
  - { rel: motivates, target: leads/cancel-relay.md }
  - { rel: motivates, target: leads/retain-first.md }
  - { rel: motivates, target: leads/binding-symbol.md }
  - { rel: motivates, target: leads/fragment-origin.md }
  - { rel: related, target: negatives/spliced-source.md }
  - { rel: related, target: negatives/unbound-symbol.md }
  - { rel: related, target: negatives/cancel-overlap.md }
  - { rel: related, target: negatives/erased-support.md }
  - { rel: related, target: negatives/binding.md }
---

# Binding a vote

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Evidence binds a vote to x when the same evidence from an honest sender could not have signaled another value to that receiver. Naming a primary can be enough for the primary to interpret its own proposal. A different receiver needs to consider conflicting proposals from a faulty primary.

## Check the assumption

Fix the receiver’s earlier messages. Could the same final byte name two different choices?

[How many bits identify the first positive vote?](../binding.md)

## Questions to investigate

- [When can one byte bind a vote?](../leads/final-code.md)
- [Who supplies the missing bytes after a return?](../leads/after-output.md)
- [What makes an omitted vote recoverable?](../leads/symbolic-vote.md)
- [What does a short acknowledgment certify after a switch?](../leads/switch-ack-binding.md)

[All related entries in the concept index](../concepts.md#binding)

## Counterexamples and limits

- [The only matching common vote can have no honest source](../negatives/spliced-source.md)
- [A symbol without an advertisement check can support the wrong value](../negatives/unbound-symbol.md)
- [Four cancellation requests can coexist with five endorsements](../negatives/cancel-overlap.md)
- [A single erased vote can hide an entire earlier stage](../negatives/erased-support.md)
- [One final byte cannot identify every fresh value](../negatives/binding.md)

## Submission studies

- [a7704e29 · Use one advertised value for both hints and votes](../submissions/a7704e29.md) · accepted
- [fe1de47f · Look up a proposal by four bytes and vote for the full value](../submissions/fe1de47f.md) · rejected
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [ac2d77a2 · Who should use the empty message?](../submissions/ac2d77a2.md) · rejected
- [6cdb044e · One empty own vote with the rest of the protocol held fixed](../submissions/6cdb044e.md) · rejected

[All related entries in the concept index](../concepts.md#binding)

## Papers

- [Round Elimination in Exact Communication Complexity](../papers.md#promise-equality) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/promise-equality.md) (2015)
- [Optimal Lossless Data Compression: Non-Asymptotics and Asymptotics](../papers.md#finite-lossless) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finite-lossless.md) (2014)
- [MiniCast: Minimizing the Communication Complexity of Reliable Broadcast](../papers.md#minicast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/minicast.md) (2025)
- [Fast Tendermint: Speeding Up a Foundational Consensus Protocol](../papers.md#fast-tendermint) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-tendermint.md) (2026)
- [HotStuff: BFT Consensus with Linearity and Responsiveness](../papers.md#basic-hotstuff) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/basic-hotstuff.md) (2019)

[All related entries in the concept index](../concepts.md#binding)

## Nearby concepts

[Wire encoding](../concepts/wire-encoding.md) · [Side information](../concepts/side-information.md) · [Confusability](../concepts/confusability.md) · [Non-equivocation](../concepts/non-equivocation.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Equivocation](../concepts/equivocation.md) · [Neutral reports](../concepts/neutral-report.md) · [What an acknowledgment confirms](../concepts/ack-binding.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Deferred votes](../concepts/deferred-vote.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Joint binding of vote fragments](../concepts/joint-binding.md) · [A label with one possible source value](../concepts/singleton-preimage.md) · [Auxiliary vote](../concepts/auxiliary-vote.md) · [What an earlier certificate proves](../concepts/indirect-certificate.md)
