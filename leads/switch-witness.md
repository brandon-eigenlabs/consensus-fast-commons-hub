---
id: "switch-witness"
title: "When can a backup voter acknowledge a different proposal?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["paired-witness-broadcast", "weak-strong", "compile-neq", "action-preconditions"]
submissions: ["66b5ac53-2313-4c18-bd79-2cce1374ad2d", "6e19a967-1e75-42f9-b3dc-4400a8814054", "0b3c1c09-8e67-481f-8ffd-5c1a0893492a"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/backup-switch.md }
  - { rel: related, target: concepts/non-equivocation.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: negatives/switches.md }
---

# When can a backup voter acknowledge a different proposal?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Conditional counterexample and finite check

With the primary missing, two five-person rosters can share just two honest participants. Treating both as free to switch can erase the only evidence linking two decisions.

## What to test

List fixed and switching reports for both candidate groups. Try binding the two switching roles to exactly one permitted group, then continue each delayed participant from the same visible history.

## What the evidence must show

Check agreement with every older certificate and with recovery. Keep the declaration of eligible groups immutable and readable after the sender stops.

## When to stop

Stop if two different results remain consistent with one delayed participant’s history, even when ordinary acknowledgments outnumber tentative ones.

## Known limitations

- [Two unrestricted switches admit conflicting supports](../negatives/switches.md)

## Related submissions

- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [6e19a967 · Four prefixes and a vote across two rosters](../submissions/6e19a967.md) · rejected
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted

## Research to consult

- [Optimistic Reliable Broadcast in Three Steps](../papers.md#paired-witness-broadcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paired-witness-broadcast.md) (2026)
- [On the Subject of Non-Equivocation: Defining Non-Equivocation in Synchronous Agreement Systems](../papers.md#weak-strong) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/weak-strong.md) (2020)
- [Revisiting the Power of Non-Equivocation in Distributed Protocols](../papers.md#compile-neq) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/compile-neq.md) (2022)
- [Relating Knowledge and Coordinated Action: The Knowledge of Preconditions Principle](../papers.md#action-preconditions) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/action-preconditions.md) (2016)

## Concepts

[Switching a backup vote](../concepts/backup-switch.md) · [Non-equivocation](../concepts/non-equivocation.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Indistinguishable histories](../concepts/indistinguishability.md)

[Research question register](../data/leads.json)
