---
id: "two-waves"
title: "How much of a two-wave decision is fixed by three initial histories?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["dgv-best-case", "fab-paxos", "fast-byzantine-consensus", "network-agnostic-validity"]
submissions: ["5f1975e5-18bc-4c14-9e00-ecdec7da7751", "82c90169-1fc0-46fc-9785-6b2e23631461", "8fabf5dd-4969-4fad-8b46-0c06666e72c8"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/message-adversary.md }
  - { rel: related, target: concepts/silence.md }
  - { rel: related, target: negatives/two-waves.md }
---

# How much of a two-wave decision is fixed by three initial histories?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Conditional argument

The same active five can see two different late validation lists. If three initial behaviors stay fixed, an observer recovering in a third execution may connect both fast decisions.

## What to test

List what each participant knew before its first remote delivery. Change an input outside a fixed triple, couple the visible choices and check whether both fast transcripts can still share the returning observer. Repeat for all ten triples.

## What the evidence must show

Construct supported finite traces for both safety comparisons. Supply a fair continuation and a positive-probability return in the middle execution. Account for all callbacks, including ideal primitives.

## When to stop

Stop if a non-replayable oracle observation or dependency on an earlier response invalidates the proposed coupling.

## Known limitations

- [A fixed active five cannot always finish in two replayable waves](../negatives/two-waves.md)

## Related submissions

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted
- [8fabf5dd · Find the minimum shared by candidate rows](../submissions/8fabf5dd.md) · accepted

## Research to consult

- [Best-Case Complexity of Asynchronous Byzantine Consensus](../papers.md#dgv-best-case) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/dgv-best-case.md) (2005)
- [Fast Byzantine Consensus](../papers.md#fab-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fab-paxos.md) (2006)
- [Revisiting Optimal Resilience of Fast Byzantine Consensus](../papers.md#fast-byzantine-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-byzantine-consensus.md) (2021)
- [Validity in Network-Agnostic Byzantine Agreement](../papers.md#network-agnostic-validity) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/network-agnostic-validity.md) (2025)

## Concepts

[Indistinguishable histories](../concepts/indistinguishability.md) · [Message delays](../concepts/communication-depth.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Lower bounds](../concepts/lower-bounds.md) · [Message adversaries](../concepts/message-adversary.md) · [Silence and null messages](../concepts/silence.md)

[Research question register](../data/leads.json)
