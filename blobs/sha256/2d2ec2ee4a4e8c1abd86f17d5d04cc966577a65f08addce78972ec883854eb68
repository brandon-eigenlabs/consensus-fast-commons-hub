---
id: "early-stopping"
title: "Early deciding and early stopping"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["cost-deciding", "sync-early-rbc", "near-stopping", "randomized-round-bound", "unbeatable"]
submissions: []
report-sections: ["related experiments-recovery.md#part-relay-floor"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/5f1975e5.md }
  - { rel: related, target: submissions/66b5ac53.md }
  - { rel: related, target: submissions/b94e35c4.md }
  - { rel: related, target: submissions/f131b751.md }
  - { rel: related, target: submissions/1be45381.md }
  - { rel: related, target: submissions/90900dcc.md }
  - { rel: related, target: submissions/202ff223.md }
  - { rel: related, target: submissions/daaccf94.md }
  - { rel: related, target: submissions/e4e7985f.md }
  - { rel: related, target: submissions/9c417458.md }
  - { rel: related, target: concepts/communication-depth.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/decision-conditions.md }
  - { rel: related, target: concepts/totality-delay.md }
  - { rel: related, target: concepts/hidden-paths.md }
  - { rel: motivates, target: leads/paired-tail.md }
  - { rel: motivates, target: leads/relay-target.md }
  - { rel: motivates, target: leads/delivery-gap.md }
  - { rel: motivates, target: leads/after-output.md }
  - { rel: related, target: negatives/relay-floor.md }
---

# Early deciding and early stopping

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A participant can fix its answer before it stops helping others. An early stopping guarantee often depends on how many failures actually occur. When measuring an optimization, ask about the first decision, the last required decision and the last send separately.

## Check the assumption

Which later messages must a voter still send after reporting its own decision?

[How early can one relay help?](../experiments-recovery.md#part-relay-floor)

## Questions to investigate

- [When does a lower mean hide more slow cases?](../leads/paired-tail.md)
- [Which receiver can use a relay that is one report short?](../leads/relay-target.md)
- [Which participant actually sets the time of the last return?](../leads/delivery-gap.md)
- [Who supplies the missing bytes after a return?](../leads/after-output.md)

## Counterexamples and limits

- [An earlier relay can shift the slowest receiver](../negatives/relay-floor.md)

## Submission studies

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted
- [b94e35c4 · Use early-vote evidence and avoid a separate wait](../submissions/b94e35c4.md) · accepted
- [f131b751 · Earlier local fallback release tied the official score](../submissions/f131b751.md) · rejected
- [1be45381 · Rule out lower validated values before voting early](../submissions/1be45381.md) · accepted

[All related entries in the concept index](../concepts.md#early-stopping)

## Papers

- [Early-Deciding Consensus is Expensive](../papers.md#cost-deciding) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/cost-deciding.md) (2013)
- [Good-case Early-Stopping Latency of Synchronous Byzantine Reliable Broadcast: The Deterministic Case (Extended Version)](../papers.md#sync-early-rbc) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/sync-early-rbc.md) (2023)
- [Near-Optimal Early Stopping with Optimal Communication](../papers.md#near-stopping) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/near-stopping.md) (2026)
- [On the Round Complexity of Randomized Byzantine Agreement](../papers.md#randomized-round-bound) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/randomized-round-bound.md) (2019)
- [Unbeatable consensus](../papers.md#unbeatable) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/unbeatable.md) (2022)

## Nearby concepts

[Message delays](../concepts/communication-depth.md) · [Optimistic decisions](../concepts/fast-path.md) · [Lower bounds](../concepts/lower-bounds.md) · [Decision preconditions](../concepts/decision-conditions.md) · [Totality delay](../concepts/totality-delay.md) · [Hidden paths](../concepts/hidden-paths.md)
