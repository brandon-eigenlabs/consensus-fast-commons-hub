---
id: "unbound-symbol"
title: "A symbol without an advertisement check can support the wrong value"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["paxos-epr", "verified-stellar"]
submissions: []
report-sections: ["derives-from experiments-recovery.md#part-deferred", "derives-from COMMONS.md#file-deferred.json"]
relations:
  - { rel: derives-from, target: experiments-recovery.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/binding-symbol.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/retained-evidence.md }
---

# A symbol without an advertisement check can support the wrong value

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Requiring the primary to be outside the group still leaves a separate check on the value.

## Witness

Let 0 advertise x honestly. With 2 and 3 faulty, group 01234 can supply x and 12356 can supply four votes for y and the symbol from 1. The symbol refers to x. The relaxed model gives 3,258 compatible pairs out of 60,031.

## Scope

The receiver must connect the symbol to the candidate. A separate check might enforce a stronger invariant with different premises.

## Check the argument

- [When does a vote with no value count?](../experiments-recovery.md#part-deferred)
- [Supporting data · deferred.json](../COMMONS.md#file-deferred.json)

## What to try next

[Can a short vote count without the receiver checking the advertised value?](../leads/binding-symbol.md)

## Background

- [Paxos Made EPR: Decidable Reasoning about Distributed Protocols](../papers.md#paxos-epr) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paxos-epr.md) (2017)
- [On the Formal Verification of the Stellar Consensus Protocol](../papers.md#verified-stellar) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/verified-stellar.md) (2020)

## Concepts

[Deferred votes](../concepts/deferred-vote.md) · [Binding a vote](../concepts/binding.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Retaining evidence across stages](../concepts/retained-evidence.md)
