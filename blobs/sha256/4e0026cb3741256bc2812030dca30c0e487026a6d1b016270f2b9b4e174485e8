---
id: "two-histories"
title: "Can two possible fault sets cover the common witnesses?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["refined-quorums", "randomized-round-bound", "fast-flexible", "relaxed-paxos"]
submissions: ["66b5ac53-2313-4c18-bd79-2cce1374ad2d", "6e19a967-1e75-42f9-b3dc-4400a8814054"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/hidden-paths.md }
  - { rel: related, target: negatives/recovery-sets.md }
---

# Can two possible fault sets cover the common witnesses?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Interactive set calculation

A fast decision and its recovery may use different sets. A witness common to all sets can be faulty in one of two alternative histories. A set-only test is useful even before the content of a vote is known.

## What to test

Intersect two fast sets and one recovery set. Count all ordered pairs of possible fault sets that cover this intersection. Edit one fast set, then change the recovery membership.

## What the evidence must show

Explain how the set-based hypotheses of the literature apply to the actual roles. For a claim about an impossibility, construct a pair of admissible histories with identical observations at an honest learner.

## When to stop

Stop if the diagnostic relies on a common role, timing assumption or message interpretation that the protocol does not have.

## Known limitations

- [Six explicit voters can leave a four-person overlap](../negatives/recovery-sets.md)

## Related submissions

- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected

## Research to consult

- [Refined Quorum Systems](../papers.md#refined-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/refined-quorums.md) (2010)
- [On the Round Complexity of Randomized Byzantine Agreement](../papers.md#randomized-round-bound) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/randomized-round-bound.md) (2019)
- [Fast Flexible Paxos: Relaxing Quorum Intersection for Fast Paxos](../papers.md#fast-flexible) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-flexible.md) (2021)
- [Relaxed Paxos: Quorum Intersection Revisited (Again)](../papers.md#relaxed-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/relaxed-paxos.md) (2022)

## Concepts

[Possible fault sets](../concepts/fault-sets.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Quorum families](../concepts/quorum-families.md) · [Hidden paths](../concepts/hidden-paths.md)

[Research question register](../data/leads.json)
