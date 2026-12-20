---
id: "non-equivocation"
title: "Non-equivocation"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["weak-strong", "compile-neq", "finwhale", "asphalion"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: binding.md }
  - { rel: related, target: submissions/5f1975e5.md }
  - { rel: related, target: submissions/28602efb.md }
  - { rel: related, target: concepts/split-brain.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/backup-switch.md }
  - { rel: related, target: concepts/binding.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/nullification.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: motivates, target: leads/switch-witness.md }
  - { rel: motivates, target: leads/ordered-local-voters.md }
  - { rel: related, target: negatives/independent-voters.md }
  - { rel: related, target: negatives/switches.md }
---

# Non-equivocation

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A sender is constrained from convincing recipients of conflicting statements for one instance. Authentication alone identifies the sender. Check separately whether a sender can omit some recipients and whether a receiver can transfer the evidence.

## Check the assumption

Does the receiver have evidence of a unique proposal, or just the name of the sender?

[How many bits identify the first positive vote?](../binding.md)

## Questions to investigate

- [When can a backup voter acknowledge a different proposal?](../leads/switch-witness.md)
- [Which earlier voters must a second local voter retain?](../leads/ordered-local-voters.md)

## Counterexamples and limits

- [Two local voters cannot act independently](../negatives/independent-voters.md)
- [Two unrestricted switches admit conflicting supports](../negatives/switches.md)

## Submission studies

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [28602efb · Calm · Name the group before learning its value](../submissions/28602efb.md) · accepted

## Papers

- [On the Subject of Non-Equivocation: Defining Non-Equivocation in Synchronous Agreement Systems](../papers.md#weak-strong) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/weak-strong.md) (2020)
- [Revisiting the Power of Non-Equivocation in Distributed Protocols](../papers.md#compile-neq) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/compile-neq.md) (2022)
- [FinWhale: An Optimally Resilient 2 Rounds Terminating DAG Protocol](../papers.md#finwhale) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/finwhale.md) (2026)
- [Asphalion: Trustworthy Shielding against Byzantine Faults](../papers.md#asphalion) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/asphalion.md) (2019)

## Nearby concepts

[Split-brain behavior](../concepts/split-brain.md) · [Network assumptions](../concepts/network-assumptions.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Switching a backup vote](../concepts/backup-switch.md) · [Binding a vote](../concepts/binding.md) · [Equivocation](../concepts/equivocation.md) · [Nullification](../concepts/nullification.md) · [Excluding a known fault](../concepts/excluded-fault.md) · [Designated local voter](../concepts/designated-voter.md)
