---
id: "binding-symbol"
title: "Can a short vote count without the receiver checking the advertised value?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["paxos-epr", "verified-stellar"]
submissions: ["36d15460-c822-41a4-a07a-3b23262b03d1", "505094bd-b3fb-4253-8398-f8b06f015c7c"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: negatives/unbound-symbol.md }
---

# Can a short vote count without the receiver checking the advertised value?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Counterexample to an omitted guard

Even when 0 is honest, an observer can misinterpret an honest symbol if it counts the symbol toward an arbitrary candidate.

## What to test

Keep 0 and 1 honest and let 2 and 3 equivocate. Group 01234 sees five votes for x. Give 12356 the symbol, four votes for y and the original advertisement of x. Compare the two guards.

## What the evidence must show

Relate an honest symbol to the immutable original vote. Also prove which value the receiver checks, and show how a sender’s later disclosure preserves this evidence.

## When to stop

Stop if the same honest symbol can satisfy two incompatible positive tests while the primary is honest.

## Known limitations

- [A symbol without an advertisement check can support the wrong value](../negatives/unbound-symbol.md)

## Related submissions

- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Research to consult

- [Paxos Made EPR: Decidable Reasoning about Distributed Protocols](../papers.md#paxos-epr) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paxos-epr.md) (2017)
- [On the Formal Verification of the Stellar Consensus Protocol](../papers.md#verified-stellar) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/verified-stellar.md) (2020)

## Concepts

[Deferred votes](../concepts/deferred-vote.md) · [Binding a vote](../concepts/binding.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Retaining evidence across stages](../concepts/retained-evidence.md)

[Research question register](../data/leads.json)
