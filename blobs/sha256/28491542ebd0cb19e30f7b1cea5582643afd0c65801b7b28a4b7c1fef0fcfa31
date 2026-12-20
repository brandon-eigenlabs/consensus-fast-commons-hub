---
id: "three-groups"
title: "Can one report help three groups and supply a third origin?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["elastic-quorums", "reconfigurable-quorums", "heterogeneous-paxos"]
submissions: ["3cefc635-3d84-4bc0-a678-08a70e1a6983", "36d15460-c822-41a4-a07a-3b23262b03d1", "e585fa7a-c934-4065-ae1f-75e85d64a493", "66b5ac53-2313-4c18-bd79-2cce1374ad2d"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/wire-encoding.md }
  - { rel: related, target: concepts/supporting-group.md }
  - { rel: related, target: concepts/johnson-graph.md }
  - { rel: related, target: negatives/unbound-origin.md }
---

# Can one report help three groups and supply a third origin?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Implemented in Triangle

A report from 1 naming 12346 can serve 12345 and 01234 under additional restrictions. An observer may also have 1’s separate proposal for the value.

## What to test

Compare pairs among these three groups. Check which other reporter could have a label in common. Then give 4 and 5 both explicit votes in 12345 and drop the input test at 1.

## What the evidence must show

Separate membership in the group, existence of an origin, and whether the receiver can reconstruct the value. Carry all three through any change of group and through recovery.

## When to stop

Stop if a single immutable report can supply the only honest origin for both values.

## Known limitations

- [A reusable report alone cannot supply the last genuine origin](../negatives/unbound-origin.md)

## Related submissions

- [3cefc635 · Triangle gives one report three possible groups](../submissions/3cefc635.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [e585fa7a · Give 5 and 6 separate domains for a compact report](../submissions/e585fa7a.md) · rejected
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted

## Research to consult

- [Fast Paxos meets Erasure-Codes and Elastic Quorums](../papers.md#elastic-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/elastic-quorums.md) (2026)
- [Reconfigurable Heterogeneous Quorum Systems](../papers.md#reconfigurable-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/reconfigurable-quorums.md) (2023)
- [Heterogeneous Paxos: Technical Report](../papers.md#heterogeneous-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/heterogeneous-paxos.md) (2020)

## Concepts

[Reusing a group report](../concepts/row-reuse.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Quorum families](../concepts/quorum-families.md) · [Wire encoding](../concepts/wire-encoding.md) · [Supporting group](../concepts/supporting-group.md) · [Johnson graph](../concepts/johnson-graph.md)

[Research question register](../data/leads.json)
