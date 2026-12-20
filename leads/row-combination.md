---
id: "row-combination"
title: "Can one positive voter combine reports from two different groups?"
role: lead
status: active-lead
licence: LicenseRef-No-Additional-Grant
cites: ["flexible-paxos", "action-preconditions", "strong-efficiency"]
submissions: ["45176d76-6210-4e0d-9e8c-242f98474049", "0b3c1c09-8e67-481f-8ffd-5c1a0893492a", "28602efb-5cf8-4227-88eb-7e34976bbb76", "66b5ac53-2313-4c18-bd79-2cce1374ad2d"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/rank-ordering.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/recovery-evidence.md }
---

# Can one positive voter combine reports from two different groups?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Agreement argument and test

A single roster may lack a fifth voice even when five distinct identities have supplied useful evidence. The signer’s own position in both retained orders may distinguish compatible evidence.

## What to test

Take three positives and two ordinary reports naming different groups. Compare the signer’s rank prefix on each group. Repeat against standard, five-report and six-report certificates and against another new certificate.

## What the evidence must show

Count each identity once. Preserve at least one honest positive for recovery. Check what happens if one honest report can be reinterpreted as a different roster.

## When to stop

Stop if opposing certificates can share only a row with incompatible interpretations or a full set of recovery disclosures loses the decision.

## Related submissions

- [45176d76 · Combine four equal votes with an explicit report](../submissions/45176d76.md) · accepted
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [28602efb · Calm · Name the group before learning its value](../submissions/28602efb.md) · accepted
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted

## Research to consult

- [Flexible Paxos: Quorum Intersection Revisited](../papers.md#flexible-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/flexible-paxos.md) (2017)
- [Relating Knowledge and Coordinated Action: The Knowledge of Preconditions Principle](../papers.md#action-preconditions) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/action-preconditions.md) (2016)
- [Strong Efficiency Lower Bounds for Byzantine Agreement](../papers.md#strong-efficiency) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/strong-efficiency.md) (2026)

## Concepts

[Decision preconditions](../concepts/decision-conditions.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Proposal ranking](../concepts/rank-ordering.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md)

[Research question register](../data/leads.json)
