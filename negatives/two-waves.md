---
id: "two-waves"
title: "A fixed active five cannot always finish in two replayable waves"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["dgv-best-case", "fab-paxos", "fast-byzantine-consensus", "network-agnostic-validity"]
submissions: []
relations:
  - { rel: derives-from, target: two-waves.md }
  - { rel: derives-from, target: wave-assumptions.md }
  - { rel: motivates, target: leads/two-waves.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/message-adversary.md }
  - { rel: related, target: concepts/silence.md }
---

# A fixed active five cannot always finish in two replayable waves

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Assume all five active participants must return after two message waves on every admissible fresh input, with the same two participants silent throughout.

## Witness

Use active identities 1, 2, 3, 5 and 6. Fix the first messages of 1, 2 and 3. Two successful transcripts with that common beginning can be coupled through a recovering observer at 0. Agreement forces the results at 5 to match. Repeating for each shared triple connects executions whose sets of valid return values are disjoint.

## Scope

The conclusion requires compatible oracle assignments, supported early choices, a finite supported middle return and the ability to vary validation histories as described in the argument. It allows success on a subset of inputs and gives no simulator latency bound.

## Check the argument

- [Can five active participants decide after two message delays?](../two-waves.md)
- [Model checks for the two-wave and three-wave arguments](../wave-assumptions.md)

## What to try next

[How much of a two-wave decision is fixed by three initial histories?](../leads/two-waves.md)

## Background

- [Best-Case Complexity of Asynchronous Byzantine Consensus](../papers.md#dgv-best-case) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/dgv-best-case.md) (2005)
- [Fast Byzantine Consensus](../papers.md#fab-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fab-paxos.md) (2006)
- [Revisiting Optimal Resilience of Fast Byzantine Consensus](../papers.md#fast-byzantine-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-byzantine-consensus.md) (2021)
- [Validity in Network-Agnostic Byzantine Agreement](../papers.md#network-agnostic-validity) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/network-agnostic-validity.md) (2025)

## Concepts

[Indistinguishable histories](../concepts/indistinguishability.md) · [Message delays](../concepts/communication-depth.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Lower bounds](../concepts/lower-bounds.md) · [Message adversaries](../concepts/message-adversary.md) · [Silence and null messages](../concepts/silence.md)
