---
id: "communication-depth"
title: "Message delays"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["paired-witness-broadcast", "dgv-best-case", "fab-paxos", "bosco", "authenticated-good-case", "hydrangea", "hydrozoan", "sbft", "adaptive-mvba", "index-coding", "message-adversary", "cost-deciding", "mbrb-steps", "lifeline", "near-stopping", "black-marlin", "minicast-rounds", "scalable-accountability", "oblivious-adversaries", "two-step-bounds", "flutter", "fast-smr"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: two-waves.md }
  - { rel: related, target: submissions/5f1975e5.md }
  - { rel: related, target: submissions/82c90169.md }
  - { rel: related, target: submissions/45176d76.md }
  - { rel: related, target: submissions/0b3c1c09.md }
  - { rel: related, target: submissions/dd0de7e3.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/early-stopping.md }
  - { rel: related, target: concepts/totality-delay.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/message-adversary.md }
  - { rel: motivates, target: leads/two-waves.md }
  - { rel: motivates, target: leads/last-sender.md }
  - { rel: motivates, target: leads/queue-depth.md }
  - { rel: motivates, target: leads/delivery-gap.md }
  - { rel: motivates, target: leads/silent-witness.md }
  - { rel: related, target: negatives/two-waves.md }
---

# Message delays

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Count the remote transfers along the longest causal path to an observation. A message sent in the second wave can depend on first-wave packets. A reply to that message adds a third transfer. Multiple packets in one wave may still occupy different queue positions and take different times to process.

## Check the assumption

Does the last reply depend on a remote response or only on an opening message?

[Can five active participants decide after two message delays?](../two-waves.md)

## Questions to investigate

- [How much of a two-wave decision is fixed by three initial histories?](../leads/two-waves.md)
- [Can a receiver finish without a third message from one active sender?](../leads/last-sender.md)
- [Which earlier receipt changes the slowest receiver?](../leads/queue-depth.md)
- [Which participant actually sets the time of the last return?](../leads/delivery-gap.md)

[All related entries in the concept index](../concepts.md#communication-depth)

## Counterexamples and limits

- [A fixed active five cannot always finish in two replayable waves](../negatives/two-waves.md)

## Submission studies

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted
- [45176d76 · Combine four equal votes with an explicit report](../submissions/45176d76.md) · accepted
- [0b3c1c09 · Certify five participants with a mix of votes and rows](../submissions/0b3c1c09.md) · accepted
- [dd0de7e3 · An empty acknowledgement still needs a value](../submissions/dd0de7e3.md) · accepted

## Papers

- [Optimistic Reliable Broadcast in Three Steps](../papers.md#paired-witness-broadcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/paired-witness-broadcast.md) (2026)
- [Best-Case Complexity of Asynchronous Byzantine Consensus](../papers.md#dgv-best-case) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/dgv-best-case.md) (2005)
- [Fast Byzantine Consensus](../papers.md#fab-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fab-paxos.md) (2006)
- [Bosco: One-Step Byzantine Asynchronous Consensus](../papers.md#bosco) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bosco.md) (2008)
- [Good-case Latency of Byzantine Broadcast: A Complete Categorization](../papers.md#authenticated-good-case) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/authenticated-good-case.md) (2021)

[All related entries in the concept index](../concepts.md#communication-depth)

## Nearby concepts

[Order of local events](../concepts/event-order.md) · [Lower bounds](../concepts/lower-bounds.md) · [Optimistic decisions](../concepts/fast-path.md) · [Early deciding and early stopping](../concepts/early-stopping.md) · [Totality delay](../concepts/totality-delay.md) · [Causal paths](../concepts/causal-paths.md) · [Message adversaries](../concepts/message-adversary.md)
