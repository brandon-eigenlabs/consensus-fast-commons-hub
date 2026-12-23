---
id: "recovery-threshold"
title: "Threshold for recovering a prior decision"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["fast-byzantine-consensus", "fast-paxos", "orcaella", "basil"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: counts.md }
  - { rel: related, target: submissions/5f1975e5.md }
  - { rel: related, target: submissions/82c90169.md }
  - { rel: related, target: submissions/36d15460.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/excluded-fault.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: motivates, target: leads/recover-six-from-five.md }
  - { rel: motivates, target: leads/one-more-backer.md }
  - { rel: related, target: negatives/witness-count.md }
  - { rel: related, target: negatives/five-report-split.md }
---

# Threshold for recovering a prior decision

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

A report count can protect a prior decision if every possible old certificate forces enough matching reports and too few reports for any rival. A missing voter and an equivocating reporter can each hide support. A fault already outside the report set cannot also misreport inside it.

## Check the assumption

What does a known fault outside the five reports change about a possible earlier six-vote decision?

[Recovering a six-vote decision](../counts.md)

## Questions to investigate

- [Can five reports preserve a decision made from six votes?](../leads/recover-six-from-five.md)
- [What can a disagreement prove when only two supporters remain?](../leads/one-more-backer.md)

## Counterexamples and limits

- [A vote for the backup cannot supply a third supporter of the primary](../negatives/witness-count.md)
- [Five reports can hide incompatible decisions from six voters](../negatives/five-report-split.md)

## Submission studies

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted
- [36d15460 · Count a deferred vote when the group omits the primary](../submissions/36d15460.md) · rejected
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Papers

- [Revisiting Optimal Resilience of Fast Byzantine Consensus](../papers.md#fast-byzantine-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-byzantine-consensus.md) (2021)
- [Fast Paxos](../papers.md#fast-paxos) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-paxos.md) (2006)
- [Orcaella: Hybrid Fault Tolerance with Client-Selectable Finality Latency](../papers.md#orcaella) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/orcaella.md) (2026)
- [Basil: Breaking up BFT with ACID (transactions)](../papers/basil.md) (2021)

## Nearby concepts

[Evidence carried into recovery](../concepts/recovery-evidence.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Excluding a known fault](../concepts/excluded-fault.md) · [Retaining evidence across stages](../concepts/retained-evidence.md) · [Possible fault sets](../concepts/fault-sets.md)
