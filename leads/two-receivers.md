---
id: "two-receivers"
title: "Can a mixed vote set justify a permanent refusal?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["uniform-adopt-commit", "fast-tendermint-repairs"]
submissions: ["45176d76-6210-4e0d-9e8c-242f98474049", "0b3c1c09-8e67-481f-8ffd-5c1a0893492a", "66b5ac53-2313-4c18-bd79-2cce1374ad2d"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/refusals.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: negatives/local-refusal.md }
---

# Can a mixed vote set justify a permanent refusal?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Counterexample to a global inference

An observer with votes split 2, 2 and 1 cannot collect five identical votes locally. Two Byzantine voters could tell another observer a different story.

## What to test

Fix who sent each vote and let the two objections to x from participants 2 and 3 change into support for x at a second receiver. Now replace one objection with a row and check every roster that the row might support.

## What the evidence must show

Specify what the first honest observer must refuse after sending the mixed report. Check its later acknowledgments and its possible contribution to a recovery certificate.

## When to stop

Stop if one honest sender can report a refusal and later provide the exact support that the refusal promised to withhold.

## Known limitations

- [Five replies split 2, 2 and 1 can hide five votes for x elsewhere](../negatives/local-refusal.md)

## Related submissions

- [45176d76 · Combine four equal votes with an explicit report](../submissions/45176d76.md) · accepted
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted

## Research to consult

- [Optimal Signature-Free Consensus Made Simple](../papers.md#uniform-adopt-commit) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/uniform-adopt-commit.md) (2026)
- [Revisiting Fast Tendermint: An Agreement Violation and Two Repairs](../papers.md#fast-tendermint-repairs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-tendermint-repairs.md) (2026)

## Concepts

[Refusals and contrary votes](../concepts/refusals.md) · [Equivocation](../concepts/equivocation.md) · [Local knowledge](../concepts/local-knowledge.md) · [Neutral reports](../concepts/neutral-report.md) · [Reusing a group report](../concepts/row-reuse.md) · [Decision preconditions](../concepts/decision-conditions.md)

[Research question register](../data/leads.json)
