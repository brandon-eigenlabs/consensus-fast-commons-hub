---
id: "indistinguishability"
title: "Indistinguishable histories"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["flp", "fast-byzantine-consensus", "revisiting-recovery", "dgv-best-case", "fab-paxos", "authenticated-good-case", "network-agnostic-validity", "hydrangea", "eventual-knowledge", "reliable-cone", "action-preconditions", "randomized-round-bound", "unbeatable", "oblivious-adversaries", "byz-generals", "easy-proofs", "mergeable-executions", "joint-views", "renaming-violations", "probabilistic-views"]
submissions: []
report-sections: ["related experiments-recovery.md#part-absent-primary"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/fd274d59.md }
  - { rel: related, target: submissions/8fabf5dd.md }
  - { rel: related, target: submissions/45176d76.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/confusability.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/hidden-paths.md }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: related, target: concepts/hidden-slot.md }
  - { rel: related, target: concepts/distributed-knowledge.md }
  - { rel: related, target: concepts/branch-replay.md }
  - { rel: motivates, target: leads/two-waves.md }
  - { rel: motivates, target: leads/last-sender.md }
  - { rel: motivates, target: leads/triple-view.md }
  - { rel: motivates, target: leads/backup-missing.md }
  - { rel: motivates, target: leads/four-replies.md }
  - { rel: motivates, target: leads/switch-witness.md }
  - { rel: motivates, target: leads/two-histories.md }
  - { rel: motivates, target: leads/neutral-versus-absent.md }
  - { rel: motivates, target: leads/missing-chain.md }
  - { rel: motivates, target: leads/observer-replay.md }
  - { rel: motivates, target: leads/recover-six-from-five.md }
  - { rel: motivates, target: leads/silent-witness.md }
  - { rel: motivates, target: leads/pooled-receipts.md }
  - { rel: related, target: negatives/five-report-split.md }
  - { rel: related, target: negatives/silent-report.md }
  - { rel: related, target: negatives/absent-primary.md }
  - { rel: related, target: negatives/four-acks.md }
  - { rel: related, target: negatives/switches.md }
  - { rel: related, target: negatives/two-waves.md }
  - { rel: related, target: negatives/recovery-sets.md }
---

# Indistinguishable histories

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Two executions look the same at a participant when its initial state, incoming events, supported local choices and visible oracle replies are the same up to the comparison point. The other participants may have acted quite differently. Copying a history requires checking its causal dependencies. An honest sender cannot be assigned incompatible histories in the same execution.

## Check the assumption

Can the same observer return the same value while two other observers see incompatible fast paths?

[Why a backup cannot simply acknowledge four reports](../experiments-recovery.md#part-absent-primary)

## Questions to investigate

- [How much of a two-wave decision is fixed by three initial histories?](../leads/two-waves.md)
- [Can a receiver finish without a third message from one active sender?](../leads/last-sender.md)
- [Does recovery actually need the same honest witness?](../leads/triple-view.md)
- [Can a reply exclude a rival without hearing the last voter?](../leads/backup-missing.md)

[All related entries in the concept index](../concepts.md#indistinguishability)

## Counterexamples and limits

- [Five reports can hide incompatible decisions from six voters](../negatives/five-report-split.md)
- [One delayed endorsement can look neutral](../negatives/silent-report.md)
- [An early backup acknowledgment can conflict with unanimity](../negatives/absent-primary.md)
- [A fixed missing acknowledgment leaves no universally safe roster](../negatives/four-acks.md)
- [Two unrestricted switches admit conflicting supports](../negatives/switches.md)

[All related entries in the concept index](../concepts.md#indistinguishability)

## Submission studies

- [fd274d59 · Lock a candidate before reliable broadcast](../submissions/fd274d59.md) · accepted
- [8fabf5dd · Find the minimum shared by candidate rows](../submissions/8fabf5dd.md) · accepted
- [45176d76 · Combine four equal votes with an explicit report](../submissions/45176d76.md) · accepted

## Papers

- [Impossibility of Distributed Consensus with One Faulty Process](../papers.md#flp) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/flp.md) (1985)
- [Revisiting Optimal Resilience of Fast Byzantine Consensus](../papers.md#fast-byzantine-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-byzantine-consensus.md) (2021)
- [Revisiting Fast Practical Byzantine Fault Tolerance](../papers.md#revisiting-recovery) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/revisiting-recovery.md) (2017)
- [Best-Case Complexity of Asynchronous Byzantine Consensus](../papers.md#dgv-best-case) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/dgv-best-case.md) (2005)
- [Fast Byzantine Consensus](../papers.md#fab-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fab-paxos.md) (2006)

[All related entries in the concept index](../concepts.md#indistinguishability)

## Nearby concepts

[Evidence carried into recovery](../concepts/recovery-evidence.md) · [Order of local events](../concepts/event-order.md) · [Lower bounds](../concepts/lower-bounds.md) · [Local knowledge](../concepts/local-knowledge.md) · [Confusability](../concepts/confusability.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Possible fault sets](../concepts/fault-sets.md) · [Hidden paths](../concepts/hidden-paths.md) · [Merging executions](../concepts/execution-merging.md) · [Hidden proposal slot](../concepts/hidden-slot.md) · [Distributed knowledge](../concepts/distributed-knowledge.md) · [Replaying one return](../concepts/branch-replay.md)
