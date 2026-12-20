---
id: "frozen-cut"
title: "What does a reply still permit its sender to do?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["pbft-recovery", "hotstuff-one", "proof-of-execution"]
submissions: ["5f1975e5-18bc-4c14-9e00-ecdec7da7751", "dd0de7e3-4ac4-4216-86cf-81e3707a0e8e", "66b5ac53-2313-4c18-bd79-2cce1374ad2d"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/verification.md }
---

# What does a reply still permit its sender to do?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Integration question

The selector for one early primary assumes each honest disclosure contains everything the sender can use later. Sending a new authorization after closing that record breaks the premise.

## What to test

Add a transition that freezes the record before disclosure. Trace a late vote, fallback activation and a missing validation in either order. Prove the record available to recovery covers every way that sender can still help a direct decision.

## What the evidence must show

Authenticate each report, preserve the ordinary fallback predicate, and include all fast return branches in the proof.

## When to stop

Stop if a later commitment requires a fact the disclosed record omitted, or every honest cut can remain blocked on a faulty sender.

## Related submissions

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [dd0de7e3 · An empty acknowledgement still needs a value](../submissions/dd0de7e3.md) · accepted
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted

## Research to consult

- [Practical Byzantine Fault Tolerance and Proactive Recovery](../papers.md#pbft-recovery) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/pbft-recovery.md) (2002)
- [HotStuff-1: Linear Consensus with One-Phase Speculation](../papers.md#hotstuff-one) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/hotstuff-one.md) (2025)
- [Proof-of-Execution: Reaching Consensus through Fault-Tolerant Speculation](../papers.md#proof-of-execution) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/proof-of-execution.md) (2021)

## Concepts

[Speculative replies](../concepts/speculative-replies.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Local knowledge](../concepts/local-knowledge.md) · [Lean certificate and replay](../concepts/verification.md)

[Research question register](../data/leads.json)
