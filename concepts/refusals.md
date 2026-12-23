---
id: "refusals"
title: "Refusals and contrary votes"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["uniform-adopt-commit", "minimmit", "fast-tendermint-repairs", "sailfish", "basil"]
submissions: []
report-sections: ["related experiments-recovery.md#part-witnesses"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/45176d76.md }
  - { rel: related, target: submissions/0b3c1c09.md }
  - { rel: related, target: concepts/neutral-report.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/nullification.md }
  - { rel: related, target: concepts/conditional-denial.md }
  - { rel: motivates, target: leads/two-receivers.md }
  - { rel: motivates, target: leads/missing-voter.md }
  - { rel: motivates, target: leads/two-options.md }
  - { rel: related, target: negatives/one-clearance.md }
  - { rel: related, target: negatives/local-refusal.md }
  - { rel: related, target: negatives/delayed-vote.md }
---

# Refusals and contrary votes

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A refusal commits a sender to withhold a particular kind of support. A vote for y can be a refusal of x if the sender cannot later vote for x. A row that carries no value may still help a roster for x. A missing reply need not be a refusal at all.

## Check the assumption

Can a refusal at one receiver rule out five matching votes at another?

[Can five votes at one receiver be impossible at another?](../experiments-recovery.md#part-witnesses)

## Questions to investigate

- [Can a mixed vote set justify a permanent refusal?](../leads/two-receivers.md)
- [When can a report of silence help cancel a value?](../leads/missing-voter.md)
- [Can two recipients clear their options separately?](../leads/two-options.md)

## Counterexamples and limits

- [A release for 5 can leave an outstanding reply to 6](../negatives/one-clearance.md)
- [Five replies split 2, 2 and 1 can hide five votes for x elsewhere](../negatives/local-refusal.md)
- [Reports of silence do not make the missing voter an objector](../negatives/delayed-vote.md)

## Submission studies

- [45176d76 · Combine four equal votes with an explicit report](../submissions/45176d76.md) · accepted
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted

## Papers

- [Optimal Signature-Free Consensus Made Simple](../papers.md#uniform-adopt-commit) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/uniform-adopt-commit.md) (2026)
- [Minimmit: Fast Finality with Even Faster Blocks](../papers.md#minimmit) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/minimmit.md) (2026)
- [Revisiting Fast Tendermint: An Agreement Violation and Two Repairs](../papers.md#fast-tendermint-repairs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-tendermint-repairs.md) (2026)
- [Sailfish: Towards Improving the Latency of DAG-Based BFT](../papers/sailfish.md) (2025)
- [Basil: Breaking up BFT with ACID (transactions)](../papers/basil.md) (2021)

## Nearby concepts

[Neutral reports](../concepts/neutral-report.md) · [Equivocation](../concepts/equivocation.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Local knowledge](../concepts/local-knowledge.md) · [Silence and null messages](../concepts/silence.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Nullification](../concepts/nullification.md) · [When a negative reply counts](../concepts/conditional-denial.md)
