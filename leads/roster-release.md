---
id: "roster-release"
title: "When does sending a flexible report early pay for its extra byte?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["erdos-ko-rado", "byzantine-quorums", "revisiting-recovery"]
submissions: ["48487466-8549-431c-8c95-8b2c1e4b5304", "113c5b72-af90-4301-bdc0-5974434fd38a", "45176d76-6210-4e0d-9e8c-242f98474049", "a9f60be6-a2a7-4bc0-9fd9-eed806d5a669", "69b6e091-9cb9-4c0b-b689-e9c1dc18b8b1", "d22f3555-027a-45e5-8094-fe3942a92b9a", "0b3c1c09-8e67-481f-8ffd-5c1a0893492a", "7a2ce48d-9af6-4642-a8a6-3ad90f4511d5"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/intersecting-families.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/recovery-evidence.md }
---

# When does sending a flexible report early pay for its extra byte?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Paired protocol experiment

An explicit group number costs a byte but may let a sender release its report while waiting for a trailing advertisement. A later receiver might use a different eligible group.

## What to test

Test a fixed group and a family with identical packet lengths. Then delay the flexible report until the fixed report could have been sent. Repeat with and without the group number. Check every pair of permitted interpretations and every placement of both faults.

## What the evidence must show

Prove that the reporting identity is counted once, that every competing interpretation shares enough other honest evidence and that the full recovery path needs no cooperation from that reporter.

## When to stop

Stop if either interpretation can leave conflicting values open in recovery, or all timing gains disappear with the same message lengths.

## Related submissions

- [48487466 · Let two reporters omit the group number](../submissions/48487466.md) · accepted
- [113c5b72 · Add a third family of short reports](../submissions/113c5b72.md) · rejected
- [45176d76 · Combine four equal votes with an explicit report](../submissions/45176d76.md) · accepted
- [a9f60be6 · Spend one byte to recover an explicit roster](../submissions/a9f60be6.md) · accepted
- [69b6e091 · Cover five groups with one common omission](../submissions/69b6e091.md) · rejected
- [d22f3555 · Use a smaller family alongside six-person certificates](../submissions/d22f3555.md) · rejected
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [7a2ce48d · Name a provisional roster before all five inputs arrive](../submissions/7a2ce48d.md) · rejected

## Research to consult

- [Intersection Theorems for Systems of Finite Sets](../papers.md#erdos-ko-rado) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/erdos-ko-rado.md) (1961)
- [Byzantine Quorum Systems](../papers.md#byzantine-quorums) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/byzantine-quorums.md) (1998)
- [Revisiting Fast Practical Byzantine Fault Tolerance](../papers.md#revisiting-recovery) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/revisiting-recovery.md) (2017)

## Concepts

[Intersecting families](../concepts/intersecting-families.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Research question register](../data/leads.json)
