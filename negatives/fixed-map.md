---
id: "fixed-map"
title: "Preserving the two rivals at once rules out both useful maps"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["renaming-violations", "joint-views", "abstract-bft"]
submissions: []
relations:
  - { rel: derives-from, target: hidden.md }
  - { rel: derives-from, target: hidden.json }
  - { rel: motivates, target: leads/two-interpretations.md }
  - { rel: related, target: concepts/value-renaming.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/joint-binding.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/origin-evidence.md }
---

# Preserving the two rivals at once rules out both useful maps

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

At receiver 5 take the original roster 01256 and the substituted roster 02356. Sender 1 votes z and 3 votes b. The target is x.

## Witness

Of the nine possible pairs of images, just one realizes a roster for x while retaining b, and just one does so while retaining z. To preserve both, 1 must stay z and 3 must stay b. No roster then gets the required x vote at its disputed position.

## Scope

The comparison can depend on the rival. The impossibility concerns one fixed map on this example. Other evidence might justify a different proof.

## Check the argument

- [What remains true when the vote is still hidden?](../hidden.md)
- [Supporting data · hidden.json](../hidden.json)

## What to try next

[Can two incomplete rosters exclude every rival?](../leads/two-interpretations.md)

## Background

- [On Reducing Linearizability to State Reachability](../papers.md#renaming-violations) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/renaming-violations.md) (2018)
- [Knowledge and Common Knowledge in a Distributed Environment](../papers.md#joint-views) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/joint-views.md) (1990)
- [The Next 700 BFT Protocols](../papers.md#abstract-bft) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/abstract-bft.md) (2010)

## Concepts

[Value renaming](../concepts/value-renaming.md) · [Deferred votes](../concepts/deferred-vote.md) · [Reusing a group report](../concepts/row-reuse.md) · [Joint binding of vote fragments](../concepts/joint-binding.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Evidence of origin](../concepts/origin-evidence.md)
