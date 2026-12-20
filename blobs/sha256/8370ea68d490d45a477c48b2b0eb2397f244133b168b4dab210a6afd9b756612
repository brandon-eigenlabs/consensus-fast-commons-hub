---
id: "local-refusal"
title: "Five replies split 2, 2 and 1 can hide five votes for x elsewhere"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["uniform-adopt-commit", "fast-tendermint-repairs"]
submissions: []
report-sections: ["derives-from experiments-recovery.md#part-witnesses", "derives-from COMMONS.md#file-witnesses.json"]
relations:
  - { rel: derives-from, target: experiments-recovery.md }
  - { rel: derives-from, target: results-evidence.json }
  - { rel: motivates, target: leads/two-receivers.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/row-reuse.md }
  - { rel: related, target: concepts/decision-conditions.md }
---

# Five replies split 2, 2 and 1 can hide five votes for x elsewhere

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Seeing that no value can reach five votes locally does not exclude five matching votes at a different receiver.

## Witness

Participant 0 sees x from 0 and 1, y from 2 and 3, and z from 4. Even two more votes for x only bring the local count to four. Participants 2 and 3 can equivocate. Participant 6 can therefore get x from 0, 1, 2, 3 and 5 without changing any honest vote.

## Scope

This construction concerns one vote per sender at each receiver. A protocol can also require acknowledgments, local validation and restrictions on which reports an honest participant may later send. The example alone gives no conflicting pair of decisions.

## Check the argument

- [Can five votes at one receiver be impossible at another?](../experiments-recovery.md#part-witnesses)
- [Supporting data · witnesses.json](../COMMONS.md#file-witnesses.json)

## What to try next

[Can a mixed vote set justify a permanent refusal?](../leads/two-receivers.md)

## Background

- [Optimal Signature-Free Consensus Made Simple](../papers.md#uniform-adopt-commit) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/uniform-adopt-commit.md) (2026)
- [Revisiting Fast Tendermint: An Agreement Violation and Two Repairs](../papers.md#fast-tendermint-repairs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-tendermint-repairs.md) (2026)

## Concepts

[Refusals and contrary votes](../concepts/refusals.md) · [Equivocation](../concepts/equivocation.md) · [Local knowledge](../concepts/local-knowledge.md) · [Neutral reports](../concepts/neutral-report.md) · [Reusing a group report](../concepts/row-reuse.md) · [Decision preconditions](../concepts/decision-conditions.md)
