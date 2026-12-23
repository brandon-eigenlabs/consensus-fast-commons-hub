---
id: "local-knowledge"
title: "Local knowledge"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["flp", "dgv-best-case", "relaxed-paxos", "eventual-knowledge", "reliable-cone", "disjoint-belief", "action-preconditions", "silence", "null-messages", "unbeatable", "it-hotstuff", "paxos-epr", "byz-generals", "small-bqs", "velisarios", "fire", "bythos", "frugal", "asphalion", "correlated-selection", "sequence", "knowledge-programs", "limited-exchange", "joint-views", "dynamic-por", "probabilistic-views", "bchain"]
submissions: []
report-sections: ["related experiments-latency.md#part-timing-margin"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-latency.md }
  - { rel: related, target: submissions/5f1975e5.md }
  - { rel: related, target: submissions/fe1de47f.md }
  - { rel: related, target: submissions/45176d76.md }
  - { rel: related, target: submissions/dd0de7e3.md }
  - { rel: related, target: submissions/d63ef864.md }
  - { rel: related, target: submissions/4629e43b.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: submissions/f131b751.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/verification.md }
  - { rel: related, target: concepts/side-information.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/equivocation.md }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/refusals.md }
  - { rel: related, target: concepts/deferred-vote.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: related, target: concepts/designated-voter.md }
  - { rel: related, target: concepts/hidden-slot.md }
  - { rel: related, target: concepts/implicit-evidence.md }
  - { rel: related, target: concepts/distributed-knowledge.md }
  - { rel: related, target: concepts/event-independence.md }
  - { rel: related, target: concepts/recipient-upgrade.md }
  - { rel: motivates, target: leads/frozen-cut.md }
  - { rel: motivates, target: leads/backup-missing.md }
  - { rel: motivates, target: leads/hint-ambiguity.md }
  - { rel: motivates, target: leads/four-replies.md }
  - { rel: motivates, target: leads/relay-target.md }
  - { rel: motivates, target: leads/missing-chain.md }
  - { rel: motivates, target: leads/two-receivers.md }
  - { rel: motivates, target: leads/known-outside.md }
  - { rel: motivates, target: leads/local-signer.md }
  - { rel: motivates, target: leads/identify-relay.md }
  - { rel: motivates, target: leads/pooled-receipts.md }
  - { rel: motivates, target: leads/checkpoint-order.md }
  - { rel: motivates, target: leads/middle-branch.md }
  - { rel: motivates, target: leads/late-upgrade.md }
  - { rel: related, target: negatives/same-signer.md }
  - { rel: related, target: negatives/restricted-timing.md }
  - { rel: related, target: negatives/prefix-guard.md }
  - { rel: related, target: negatives/fixed-relay.md }
  - { rel: related, target: negatives/omit-voter.md }
  - { rel: related, target: negatives/trust-voter.md }
  - { rel: related, target: negatives/inside-primary.md }
  - { rel: related, target: negatives/local-refusal.md }
  - { rel: related, target: negatives/absent-primary.md }
  - { rel: related, target: negatives/four-acks.md }
  - { rel: related, target: negatives/relay-floor.md }
---

# Local knowledge

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Consider all admissible executions that give a participant the same local history. A fact follows from that history when it holds in every one of those executions. Limiting the test to runs where the observer is honest can change the conclusion. Check the exact definition used in each paper.

## Check the assumption

What could a receiver infer from its first two arrivals if either sender could equivocate?

[How 25 bytes can change a vote](../experiments-latency.md#part-timing-margin)

## Questions to investigate

- [What does a reply still permit its sender to do?](../leads/frozen-cut.md)
- [Can a reply exclude a rival without hearing the last voter?](../leads/backup-missing.md)
- [Can two full votes share a short representation?](../leads/hint-ambiguity.md)
- [Can one remote observer return with only four confirmations?](../leads/four-replies.md)

[All related entries in the concept index](../concepts.md#local-knowledge)

## Counterexamples and limits

- [Two packets from 3 fill only one position](../negatives/same-signer.md)
- [A faster answer in one trace can leave its entire class unchanged](../negatives/restricted-timing.md)
- [An extra checkpoint can spoil the literal pattern](../negatives/prefix-guard.md)
- [Three relays need not name a particular honest sender](../negatives/fixed-relay.md)
- [Ordinary use must retain the designated voter](../negatives/omit-voter.md)

[All related entries in the concept index](../concepts.md#local-knowledge)

## Submission studies

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [fe1de47f · Look up a proposal by four bytes and vote for the full value](../submissions/fe1de47f.md) · rejected
- [45176d76 · Combine four equal votes with an explicit report](../submissions/45176d76.md) · accepted
- [dd0de7e3 · An empty acknowledgement still needs a value](../submissions/dd0de7e3.md) · accepted
- [d63ef864 · Send two batches and wait for a quorum](../submissions/d63ef864.md) · rejected

[All related entries in the concept index](../concepts.md#local-knowledge)

## Papers

- [Impossibility of Distributed Consensus with One Faulty Process](../papers.md#flp) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/flp.md) (1985)
- [Best-Case Complexity of Asynchronous Byzantine Consensus](../papers.md#dgv-best-case) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/dgv-best-case.md) (2005)
- [Relaxed Paxos: Quorum Intersection Revisited (Again)](../papers.md#relaxed-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/relaxed-paxos.md) (2022)
- [A Characterization of Eventual Byzantine Agreement](../papers.md#eventual-knowledge) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/eventual-knowledge.md) (2001)
- [Causality and Epistemic Reasoning in Byzantine Multi-Agent Systems](../papers.md#reliable-cone) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/reliable-cone.md) (2019)

[All related entries in the concept index](../concepts.md#local-knowledge)

## Nearby concepts

[Indistinguishable histories](../concepts/indistinguishability.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Speculative replies](../concepts/speculative-replies.md) · [Lean certificate and replay](../concepts/verification.md) · [Side information](../concepts/side-information.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Equivocation](../concepts/equivocation.md) · [Silence and null messages](../concepts/silence.md) · [Causal paths](../concepts/causal-paths.md) · [Refusals and contrary votes](../concepts/refusals.md) · [Deferred votes](../concepts/deferred-vote.md) · [Excluding a known fault](../concepts/excluded-fault.md) · [Designated local voter](../concepts/designated-voter.md) · [Hidden proposal slot](../concepts/hidden-slot.md) · [Evidence from a sender’s choice of message](../concepts/implicit-evidence.md) · [Distributed knowledge](../concepts/distributed-knowledge.md) · [Independence of events](../concepts/event-independence.md) · [Who can use an upgraded reply](../concepts/recipient-upgrade.md)
