---
id: "provisional-recovery"
title: "Can a revocable preference speed up a binding vote?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["revisiting-recovery", "thelma", "ditto", "connected-consensus", "zyzzyva", "proof-of-execution"]
submissions: ["5f1975e5-18bc-4c14-9e00-ecdec7da7751", "82c90169-1fc0-46fc-9785-6b2e23631461", "dd0de7e3-4ac4-4216-86cf-81e3707a0e8e"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/speculative-replies.md }
---

# Can a revocable preference speed up a binding vote?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Partial proof for a fixed primary

A receiver might save one handler by using a provisional endorsement. A change of preference then leaves different evidence at the receiver and at the endorsing participant.

## What to test

Replay the example in the recovery study. Keep the endorsement, actual vote, group state and candidate as four separate facts. Vary which participant can decide, which senders a weak quorum can count, and whether the original endorser may stay silent.

## What the evidence must show

Show that every possible early return excludes every different honest candidate. Give a separate termination argument for an honest endorser whose vote never reaches a particular recipient before recovery starts.

## When to stop

Stop if a conflicting candidate remains possible, or the change requires a later message from a possibly silent sender.

## Related submissions

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted
- [dd0de7e3 · An empty acknowledgement still needs a value](../submissions/dd0de7e3.md) · accepted

## Research to consult

- [Revisiting Fast Practical Byzantine Fault Tolerance](../papers.md#revisiting-recovery) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/revisiting-recovery.md) (2017)
- [Revisiting Fast Practical Byzantine Fault Tolerance: Thelma, Velma, and Zelma](../papers.md#thelma) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/thelma.md) (2018)
- [Jolteon and Ditto: Network-Adaptive Efficient Consensus with Asynchronous Fallback](../papers.md#ditto) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/ditto.md) (2022)
- [Multi-Valued Connected Consensus: A New Perspective on Crusader Agreement and Adopt-Commit](../papers.md#connected-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/connected-consensus.md) (2024)
- [Zyzzyva: Speculative Byzantine Fault Tolerance](../papers.md#zyzzyva) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/zyzzyva.md) (2009)
- [Proof-of-Execution: Reaching Consensus through Fault-Tolerant Speculation](../papers.md#proof-of-execution) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/proof-of-execution.md) (2021)

## Concepts

[Optimistic decisions](../concepts/fast-path.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Fallback and locks](../concepts/fallback.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Speculative replies](../concepts/speculative-replies.md)

[Research question register](../data/leads.json)
