---
id: "family-tag"
title: "Can the explicit roster itself select a safe family?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["erdos-ko-rado", "asymmetric-trust", "flexible-bft"]
submissions: ["48487466-8549-431c-8c95-8b2c1e4b5304", "69b6e091-9cb9-4c0b-b689-e9c1dc18b8b1", "28602efb-5cf8-4227-88eb-7e34976bbb76", "66b5ac53-2313-4c18-bd79-2cce1374ad2d"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/intersecting-families.md }
  - { rel: related, target: concepts/quorum-families.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/verification.md }
---

# Can the explicit roster itself select a safe family?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Implemented in Multi

Multi uses the original report to choose a family and verifies every pair. Can a different reporter cover a disjoint collection of rosters?

## What to test

Let the original named group select a family. Require both the original and proposed groups to be members. Enumerate every pair of possible targets after deleting the reporter. Track that same original report in the state invariant and test conflicting packets from a faulty reporter.

## What the evidence must show

Each honest contribution has a single origin. The proof must handle the case where different receivers see different faulty reports.

## When to stop

Stop if an honest sender can be reinterpreted through two unrelated families, or the family can remove the last honest witness.

## Related submissions

- [48487466 · Let two reporters omit the group number](../submissions/48487466.md) · accepted
- [69b6e091 · Cover five groups with one common omission](../submissions/69b6e091.md) · rejected
- [28602efb · Calm · Name the group before learning its value](../submissions/28602efb.md) · accepted
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted

## Research to consult

- [Intersection Theorems for Systems of Finite Sets](../papers.md#erdos-ko-rado) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/erdos-ko-rado.md) (1961)
- [Asymmetric distributed trust](../papers.md#asymmetric-trust) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/asymmetric-trust.md) (2024)
- [Flexible Byzantine Fault Tolerance](../papers.md#flexible-bft) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/flexible-bft.md) (2019)

## Concepts

[Intersecting families](../concepts/intersecting-families.md) · [Quorum families](../concepts/quorum-families.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Lean certificate and replay](../concepts/verification.md)

[Research question register](../data/leads.json)
