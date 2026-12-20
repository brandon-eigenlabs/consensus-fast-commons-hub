---
id: "last-sender"
title: "Can a receiver finish without a third message from one active sender?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["authenticated-good-case", "hydrangea", "hydrozoan", "bosco"]
submissions: ["82c90169-1fc0-46fc-9785-6b2e23631461", "0b3c1c09-8e67-481f-8ffd-5c1a0893492a", "dd0de7e3-4ac4-4216-86cf-81e3707a0e8e"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/recovery-evidence.md }
---

# Can a receiver finish without a third message from one active sender?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Counterfactual test

Eliminating one incoming packet can change what a remote participant can ever learn about the decision. A message carrying the missing information under another name still has a causal cost.

## What to test

Compare two active groups of five that share a receiver and two other parties. Trace all dependencies of the receiver’s return. Vary the two nonshared inputs and replace the missing sender with one outside the first group.

## What the evidence must show

If the two results may differ, locate the delivery, authentication guarantee or oracle outcome that breaks the replay. Show that every new fast return is respected by later fallback.

## When to stop

Stop if identical recovery histories permit different fast values or the alternative group must wait an extra network delay on a required case.

## Related submissions

- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [dd0de7e3 · An empty acknowledgement still needs a value](../submissions/dd0de7e3.md) · accepted

## Research to consult

- [Good-case Latency of Byzantine Broadcast: A Complete Categorization](../papers.md#authenticated-good-case) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/authenticated-good-case.md) (2021)
- [Hydrangea: Optimistic Two-Round Partial Synchrony with Improved Fault Resilience](../papers.md#hydrangea) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/hydrangea.md) (2026)
- [Hydrozoan: Latency-Adaptive DAG Consensus under Mixed Byzantine and Crash Faults](../papers.md#hydrozoan) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/hydrozoan.md) (2026)
- [Bosco: One-Step Byzantine Asynchronous Consensus](../papers.md#bosco) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bosco.md) (2008)

## Concepts

[Message delays](../concepts/communication-depth.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Optimistic decisions](../concepts/fast-path.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Research question register](../data/leads.json)
