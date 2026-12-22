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
  - { rel: related, target: submissions/05160cc5.md }
  - { rel: related, target: submissions/22cacd0e.md }
  - { rel: related, target: submissions/cc2db5e9.md }
  - { rel: related, target: concepts/external-validity.md }
  - { rel: related, target: concepts/origin-evidence.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/coverage-by-deadline.md }
  - { rel: motivates, target: leads/wait-for-validation.md }
  - { rel: motivates, target: leads/ninth-position.md }
  - { rel: related, target: negatives/equal-coverage.md }
  - { rel: related, target: negatives/changed-ack.md }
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
- [When does keeping position 17 early justify deferring position 9?](../leads/ninth-position.md)

## Counterexamples and limits

- [Complete final coverage can miss an earlier request](../negatives/equal-coverage.md)
- [A changed acknowledgment time need not change a completion](../negatives/changed-ack.md)
- [A unique possibility need not have an honest validator](../negatives/missing-validation.md)

## Submission studies

- [28602efb · Calm · Name the group before learning its value](../submissions/28602efb.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [05160cc5 · An earlier ballot tied the official score](../submissions/05160cc5.md) · rejected
- [22cacd0e · Earlier advertisements can remove useful evidence](../submissions/22cacd0e.md) · rejected
- [cc2db5e9 · Use arrival order to issue a row before readiness](../submissions/cc2db5e9.md) · rejected

## Papers

- [On the Validity of Consensus](../papers.md#validity-of-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/validity-of-consensus.md) (2023)
- [Secure and Efficient Asynchronous Broadcast Protocols](../papers.md#ckps) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/ckps.md) (2001)
- [Dumbo-MVBA: Optimal Multi-Valued Validated Asynchronous Byzantine Agreement, Revisited](../papers.md#dumbo-mvba) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/dumbo-mvba.md) (2020)

## Nearby concepts

[External validity](../concepts/external-validity.md) · [Evidence of origin](../concepts/origin-evidence.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Order of local events](../concepts/event-order.md) · [Coverage by a deadline](../concepts/coverage-by-deadline.md)
