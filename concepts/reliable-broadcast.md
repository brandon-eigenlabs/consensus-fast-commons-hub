---
id: "reliable-broadcast"
title: "Reliable broadcast"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["bracha", "cachin-tessaro-avid", "abraham-ren-xiang", "fin", "locher-broadcast", "locher-failure", "opt-rbc", "paired-witness-broadcast", "graded-dispersal", "supported-broadcast", "chitu", "balanced-brb", "modular-brb", "ociorcool", "coded-brb-benchmark", "authenticated-good-case", "message-adversary", "sync-early-rbc", "mbrb-steps", "scalable-brb", "dynamic-brb", "minicast", "minicast-rounds", "pullcast", "federated-quorums", "quorum-subsumption", "simple-it", "holistic-verification", "frugal", "ckps", "bracha-dolev", "code-core"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: model.md }
  - { rel: related, target: submissions/b2902204.md }
  - { rel: related, target: submissions/8621379f.md }
  - { rel: related, target: submissions/c1ae53ed.md }
  - { rel: related, target: submissions/430e5d7e.md }
  - { rel: related, target: submissions/e59893bc.md }
  - { rel: related, target: submissions/3f49a92b.md }
  - { rel: related, target: submissions/41fd8e9a.md }
  - { rel: related, target: submissions/b8ab603b.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/dispersal.md }
  - { rel: related, target: concepts/totality-delay.md }
  - { rel: related, target: concepts/relay-threshold.md }
  - { rel: motivates, target: leads/broadcast-transfer.md }
  - { rel: motivates, target: leads/fast-rbc.md }
  - { rel: motivates, target: leads/coded-cost.md }
  - { rel: motivates, target: leads/after-output.md }
  - { rel: motivates, target: leads/cancel-relay.md }
  - { rel: related, target: negatives/cancel-overlap.md }
---

# Reliable broadcast

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

One designated sender tries to get a consistent payload to every honest participant. Totality links one honest delivery to eventual delivery by others. A broadcast subroutine can establish those facts about a sender while participants still disagree about which sender to select.

## Check the assumption

Which delivery guarantees would be lost if recipients skipped a confirmation phase?

[From a certificate to a latency score](../model.md)

## Questions to investigate

- [When can an optimistic broadcast result help?](../leads/broadcast-transfer.md)
- [Does the broadcast optimism budget transfer?](../leads/fast-rbc.md)
- [When does a coded broadcast reduce the last receiver’s delay?](../leads/coded-cost.md)
- [Who supplies the missing bytes after a return?](../leads/after-output.md)

[All related entries in the concept index](../concepts.md#reliable-broadcast)

## Counterexamples and limits

- [Four cancellation requests can coexist with five endorsements](../negatives/cancel-overlap.md)

## Submission studies

- [b2902204 · Start secret sharing while proposals travel](../submissions/b2902204.md) · accepted
- [8621379f · Choose a supported value in round zero](../submissions/8621379f.md) · accepted
- [c1ae53ed · Deliver after every participant echoes](../submissions/c1ae53ed.md) · accepted
- [430e5d7e · A shorter broadcast header reached the proof gate](../submissions/430e5d7e.md) · failed
- [e59893bc · Port unanimous Echo to the sharing-request baseline](../submissions/e59893bc.md) · accepted

[All related entries in the concept index](../concepts.md#reliable-broadcast)

## Papers

- [Asynchronous Byzantine Agreement Protocols](../papers.md#bracha) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/bracha.md) (1987)
- [Asynchronous Verifiable Information Dispersal](../papers.md#cachin-tessaro-avid) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/cachin-tessaro-avid.md) (2005)
- [Good-Case and Bad-Case Latency of Unauthenticated Byzantine Broadcast: A Complete Categorization](../papers.md#abraham-ren-xiang) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/abraham-ren-xiang.md) (2022)
- [FIN: Practical Signature-Free Asynchronous Common Subset in Constant Time](../papers.md#fin) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fin.md) (2023)
- [Byzantine Reliable Broadcast with Low Communication and Time Complexity](../papers.md#locher-broadcast) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/locher-broadcast.md) (2025)

[All related entries in the concept index](../concepts.md#reliable-broadcast)

## Nearby concepts

[Quorum intersection](../concepts/quorum-intersection.md) · [Lower bounds](../concepts/lower-bounds.md) · [Information dispersal](../concepts/dispersal.md) · [Totality delay](../concepts/totality-delay.md) · [Relay thresholds](../concepts/relay-threshold.md)
