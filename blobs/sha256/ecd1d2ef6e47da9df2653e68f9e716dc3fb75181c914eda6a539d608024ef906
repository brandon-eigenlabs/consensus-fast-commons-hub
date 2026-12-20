---
id: "shared-row-budget"
title: "Which additional roster can a row safely name?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["federated-quorums", "quorum-subsumption", "byzantine-quorums", "erdos-ko-rado"]
submissions: ["66b5ac53-2313-4c18-bd79-2cce1374ad2d", "0b3c1c09-8e67-481f-8ffd-5c1a0893492a", "6e19a967-1e75-42f9-b3dc-4400a8814054", "3f2d46fd-41f6-42ed-98fc-6ac88bb94727", "e585fa7a-c934-4065-ae1f-75e85d64a493"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/intersecting-families.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: negatives/two-extensions.md }
---

# Which additional roster can a row safely name?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Exact condition and finite check

For two different five-member rosters, allowing one more sender to reuse its row can consume the last honest positive in their intersection. Choices that work separately can conflict together.

## What to test

For every pair of rosters count identities that can use one immutable original row in both. Under independent report choices keep this count below the intersection size minus two. Try adding target 01246 to original 01234 at 1 alone, at 4 alone and at both. Recheck every affected pair before comparing delivery times.

## What the evidence must show

Keep at least three positives per regular support, count only positions inside each roster and preserve a unique value for an honest primary. Check the new rule against switches, symbolic returns and recovery separately.

## When to stop

Stop if two Byzantine common senders and shared rows can cover the whole intersection, or the predicted gain depends on a row an honest sender could never emit.

## Known limitations

- [Two safe-looking extensions fail together](../negatives/two-extensions.md)

## Related submissions

- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [3f2d46fd · Let the last two participants report early](../submissions/3f2d46fd.md) · rejected
- [e585fa7a · Give 5 and 6 separate domains for a compact report](../submissions/e585fa7a.md) · rejected

## Research to consult

- [Federated Byzantine Quorum Systems](../papers.md#federated-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/federated-quorums.md) (2019)
- [Quorum Subsumption for Heterogeneous Quorum Systems](../papers.md#quorum-subsumption) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/quorum-subsumption.md) (2023)
- [Byzantine Quorum Systems](../papers.md#byzantine-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/byzantine-quorums.md) (1998)
- [Intersection Theorems for Systems of Finite Sets](../papers.md#erdos-ko-rado) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/erdos-ko-rado.md) (1961)

## Concepts

[Quorum families](../concepts/quorum-families.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Intersecting families](../concepts/intersecting-families.md) · [Equivocation](../concepts/equivocation.md) · [Possible fault sets](../concepts/fault-sets.md) · [Reusing a group report](../concepts/row-reuse.md)

[Research question register](../data/leads.json)
