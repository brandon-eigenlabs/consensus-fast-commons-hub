---
id: "validation-spread"
title: "Eventual spread of validation"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["validity-of-consensus", "ckps", "dumbo-mvba"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: recovery-reading.md }
  - { rel: related, target: submissions/28602efb.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: motivates, target: leads/wait-for-validation.md }
  - { rel: related, target: negatives/missing-validation.md }
---

# Eventual spread of validation

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Under the liveness assumptions, once one honest party proposes or validates a value, all honest parties eventually validate it. A return still requires a proposal in the abstract history and validation by that specific party. A Byzantine proposal by itself need never trigger spread.

## Check the assumption

A value could explain all prior decisions. Which honest event ensures that the next receiver will ever validate it?

[How much can five reports say about six votes?](../recovery-reading.md)

## Questions to investigate

- [When can a party safely wait for validation of a recovered value?](../leads/wait-for-validation.md)

## Counterexamples and limits

- [A unique possibility need not have an honest validator](../negatives/missing-validation.md)

## Submission studies

- [28602efb · Calm · Name the group before learning its value](../submissions/28602efb.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected

## Papers

- [On the Validity of Consensus](../papers/validity-of-consensus.md) (2023)
- [Secure and Efficient Asynchronous Broadcast Protocols](../papers/ckps.md) (2001)
- [Dumbo-MVBA: Optimal Multi-Valued Validated Asynchronous Byzantine Agreement, Revisited](../papers/dumbo-mvba.md) (2020)

## Nearby concepts

[External validity](../concepts/external-validity.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Order of local events](../concepts/event-order.md)
