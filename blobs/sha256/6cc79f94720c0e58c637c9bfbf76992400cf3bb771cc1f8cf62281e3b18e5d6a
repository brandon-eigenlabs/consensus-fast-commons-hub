---
id: "two-interpretations"
title: "Can two incomplete rosters exclude every rival?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["renaming-violations", "joint-views", "abstract-bft"]
submissions: ["36d15460-c822-41a4-a07a-3b23262b03d1", "3cefc635-3d84-4bc0-a678-08a70e1a6983", "6e19a967-1e75-42f9-b3dc-4400a8814054", "4629e43b-63c0-4669-bf3b-9926b899825b", "1f095b44-7c85-4c4a-8c7f-4e849db045ce"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/value-renaming.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/joint-binding.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: negatives/fixed-map.md }
---

# Can two incomplete rosters exclude every rival?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Proof comparison

A receiver sees an unresolved endorsement from 1, which advertises b and can only hide a vote different from b. An outsider votes for b. One roster uses the endorser and another substitutes the outsider. Neither receipt tells the receiver the hidden vote.

## What to test

Take distinct x, b and z. Use 01256 for x with a hidden z at 1 and 02356 with a real b at 3. For a rival b, rename only the vote at 1 to x. For a rival z, rename b votes to x. Check which genuine rival vote a single fixed choice would erase. Then compare two receivers each using both rosters.

## What the evidence must show

Prove that every rival still has its supporting votes and marks in the chosen interpretation. Recheck row guards, honest origin and all switching cases. For two such receivers, establish a shared genuine advertisement before using a joint map. Reconstruct recovery from the original disclosures.

## When to stop

Stop if the required map changes a genuine rival vote, a common backup depends on a faulty sender, or recovery needs a packet created only by the map.

## Known limitations

- [Preserving the two rivals at once rules out both useful maps](../negatives/fixed-map.md)

## Related submissions

- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Research to consult

- [On Reducing Linearizability to State Reachability](../papers.md#renaming-violations) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/renaming-violations.md) (2018)
- [Knowledge and Common Knowledge in a Distributed Environment](../papers.md#joint-views) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/joint-views.md) (1990)
- [The Next 700 BFT Protocols](../papers.md#abstract-bft) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/abstract-bft.md) (2010)

## Concepts

[Value renaming](../concepts/value-renaming.md) · [Deferred votes](../concepts/deferred-vote.md) · [Reusing a group report](../concepts/row-reuse.md) · [Joint binding of vote fragments](../concepts/joint-binding.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Evidence of origin](../concepts/origin-evidence.md)

[Research question register](../data/leads.json)
