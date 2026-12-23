---
id: "causal-paths"
title: "Causal paths"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["reliable-cone", "disjoint-belief", "action-preconditions", "null-messages", "unbeatable", "lamport-bounds", "easy-proofs", "mergeable-executions", "cheap-paxos", "fire", "bythos", "informed-marking", "burst-recovery", "list-schedules", "timing-inversion", "sailfish"]
submissions: []
report-sections: ["related experiments-latency.md#part-phase"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-latency.md }
  - { rel: related, target: submissions/0dc2c432.md }
  - { rel: related, target: submissions/3f2d46fd.md }
  - { rel: related, target: submissions/b5dd9db7.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/62127452.md }
  - { rel: related, target: submissions/4c5900eb.md }
  - { rel: related, target: submissions/a91bee44.md }
  - { rel: related, target: concepts/hidden-paths.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: related, target: concepts/receipt-evidence.md }
  - { rel: related, target: concepts/blocked-decoding.md }
  - { rel: related, target: concepts/scheduling-anomaly.md }
  - { rel: related, target: concepts/critical-path-switch.md }
  - { rel: related, target: concepts/event-independence.md }
  - { rel: related, target: concepts/branch-replay.md }
  - { rel: motivates, target: leads/queue-depth.md }
  - { rel: motivates, target: leads/backup-missing.md }
  - { rel: motivates, target: leads/skip-handler.md }
  - { rel: motivates, target: leads/launch-margin.md }
  - { rel: motivates, target: leads/cancel-relay.md }
  - { rel: motivates, target: leads/observer-replay.md }
  - { rel: motivates, target: leads/silent-witness.md }
  - { rel: related, target: negatives/cancel-overlap.md }
  - { rel: related, target: negatives/early-pledge.md }
  - { rel: related, target: negatives/timing-reversal.md }
  - { rel: related, target: negatives/absent-primary.md }
---

# Causal paths

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A chain of local steps, sends and receives lets one event affect a later event. A path permits influence. Establishing that it actually communicated a fact requires checking what the participating processes knew and sent.

## Check the assumption

Which earlier message changes a vote at the next checkpoint?

[How much time can a sender lose?](../experiments-latency.md#part-phase)

## Questions to investigate

- [Which earlier receipt changes the slowest receiver?](../leads/queue-depth.md)
- [Can a reply exclude a rival without hearing the last voter?](../leads/backup-missing.md)
- [Can a pledge replace one reply without binding an honest voter twice?](../leads/skip-handler.md)
- [Which order changes actually move the last decision?](../leads/launch-margin.md)

[All related entries in the concept index](../concepts.md#causal-paths)

## Counterexamples and limits

- [Four cancellation requests can coexist with five endorsements](../negatives/cancel-overlap.md)
- [Three compatible followers can include a neutral pledger](../negatives/early-pledge.md)
- [More early finishes can still raise the worst time](../negatives/timing-reversal.md)
- [An early backup acknowledgment can conflict with unanimity](../negatives/absent-primary.md)

## Submission studies

- [0dc2c432 · A checkpoint and a different use of the empty code](../submissions/0dc2c432.md) · rejected
- [3f2d46fd · Let the last two participants report early](../submissions/3f2d46fd.md) · rejected
- [b5dd9db7 · Stagger the sharing and shorten two different reports](../submissions/b5dd9db7.md) · accepted
- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [62127452 · Test the empty own vote at both backup senders](../submissions/62127452.md) · rejected

[All related entries in the concept index](../concepts.md#causal-paths)

## Papers

- [Causality and Epistemic Reasoning in Byzantine Multi-Agent Systems](../papers.md#reliable-cone) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/reliable-cone.md) (2019)
- [A Sufficient Condition for Gaining Belief in Byzantine Fault-Tolerant Distributed Systems](../papers.md#disjoint-belief) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/disjoint-belief.md) (2023)
- [Relating Knowledge and Coordinated Action: The Knowledge of Preconditions Principle](../papers.md#action-preconditions) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/action-preconditions.md) (2016)
- [Null Messages, Information and Coordination](../papers.md#null-messages) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/null-messages.md) (2023)
- [Unbeatable consensus](../papers.md#unbeatable) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/unbeatable.md) (2022)

[All related entries in the concept index](../concepts.md#causal-paths)

## Nearby concepts

[Hidden paths](../concepts/hidden-paths.md) · [Message delays](../concepts/communication-depth.md) · [Local knowledge](../concepts/local-knowledge.md) · [Order of local events](../concepts/event-order.md) · [Timing margin](../concepts/timing-margin.md) · [Silence and null messages](../concepts/silence.md) · [Relay thresholds](../concepts/relay-threshold.md) · [Merging executions](../concepts/execution-merging.md) · [Evidence of receipt](../concepts/receipt-evidence.md) · [Blocked decoding](../concepts/blocked-decoding.md) · [Scheduling anomaly](../concepts/scheduling-anomaly.md) · [Critical path switch](../concepts/critical-path-switch.md) · [Independence of events](../concepts/event-independence.md) · [Replaying one return](../concepts/branch-replay.md)
