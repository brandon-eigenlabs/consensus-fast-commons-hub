---
id: "absent-primary"
title: "An early backup acknowledgment can conflict with unanimity"
role: negative-result
status: refuted-negative
licence: LicenseRef-No-Additional-Grant
cites: ["eventual-knowledge", "reliable-cone", "disjoint-belief", "revisiting-recovery"]
submissions: []
report-sections: ["derives-from experiments-recovery.md#part-absent-primary"]
relations:
  - { rel: derives-from, target: experiments-recovery.md }
  - { rel: derives-from, target: wave-assumptions.md }
  - { rel: motivates, target: leads/backup-missing.md }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/causal-paths.md }
---

# An early backup acknowledgment can conflict with unanimity

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Even five final acknowledgments may leave a hidden decision if a backup can reply before hearing the fifth ballot.

## Witness

Let voter 2 acknowledge x after reports from 2, 4, 5 and 6. The advertisement from 3 has arrived but its ballot has not. In a second history 0, 1 and 3 can vote for y before hearing those choices. A middle execution delays the primary at 2 and 4. The three possible faulty pairs are {5, 6}, {3, 4} and {2, 4}. Replaying the common observations forces one supported return to equal both x and y.

## Scope

The construction requires reproducible initial traffic, compatible oracle outcomes, independent delivery and a fair continuation. New evidence from 3, or a different condition for unanimity, can prevent the replay. The example concerns a proposed change.

## Check the argument

- [Why a backup cannot simply acknowledge four reports](../experiments-recovery.md#part-absent-primary)
- [Model checks for the two-wave and three-wave arguments](../wave-assumptions.md)

## What to try next

[Can a reply exclude a rival without hearing the last voter?](../leads/backup-missing.md)

## Background

- [A Characterization of Eventual Byzantine Agreement](../papers.md#eventual-knowledge) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/eventual-knowledge.md) (2001)
- [Causality and Epistemic Reasoning in Byzantine Multi-Agent Systems](../papers.md#reliable-cone) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/reliable-cone.md) (2019)
- [A Sufficient Condition for Gaining Belief in Byzantine Fault-Tolerant Distributed Systems](../papers.md#disjoint-belief) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/disjoint-belief.md) (2023)
- [Revisiting Fast Practical Byzantine Fault Tolerance](../papers.md#revisiting-recovery) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/revisiting-recovery.md) (2017)

## Concepts

[Local knowledge](../concepts/local-knowledge.md) · [Speculative replies](../concepts/speculative-replies.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Causal paths](../concepts/causal-paths.md)
