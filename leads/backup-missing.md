---
id: "backup-missing"
title: "Can a reply exclude a rival without hearing the last voter?"
role: lead
status: proof-obligation
licence: LicenseRef-No-Additional-Grant
cites: ["eventual-knowledge", "reliable-cone", "disjoint-belief", "revisiting-recovery"]
submissions: ["5f1975e5-18bc-4c14-9e00-ecdec7da7751", "7a2ce48d-9af6-4642-a8a6-3ad90f4511d5", "66b5ac53-2313-4c18-bd79-2cce1374ad2d"]
relations:
  - { rel: derives-from, target: data/leads.json }
  - { rel: related, target: concepts/local-knowledge.md }
  - { rel: related, target: concepts/speculative-replies.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/quorum-intersection.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: negatives/absent-primary.md }
---

# Can a reply exclude a rival without hearing the last voter?

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

**Research status** · Conditional counterexample

A backup may see four early reports and just an advertisement from the fifth participant. The latter could still vote for a delayed primary in another execution.

## What to test

Write the set of events each report depends on. Hold the advertising history fixed and change the missing ballot. Replay the disputed histories at an observer who did not receive either fast decision.

## What the evidence must show

Allow two arbitrary Byzantine identities and preserve the separate unanimous rule. Check the same authenticated local histories through the delayed observer’s finite return.

## When to stop

Stop if the delayed observer sees the same transcript under both forced results.

## Known limitations

- [An early backup acknowledgment can conflict with unanimity](../negatives/absent-primary.md)

## Related submissions

- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [7a2ce48d · Name a provisional roster before all five inputs arrive](../submissions/7a2ce48d.md) · rejected
- [66b5ac53 · Multi · Let one original report select several safe rosters](../submissions/66b5ac53.md) · accepted

## Research to consult

- [A Characterization of Eventual Byzantine Agreement](../papers.md#eventual-knowledge) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/eventual-knowledge.md) (2001)
- [Causality and Epistemic Reasoning in Byzantine Multi-Agent Systems](../papers.md#reliable-cone) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/reliable-cone.md) (2019)
- [A Sufficient Condition for Gaining Belief in Byzantine Fault-Tolerant Distributed Systems](../papers.md#disjoint-belief) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/disjoint-belief.md) (2023)
- [Revisiting Fast Practical Byzantine Fault Tolerance](../papers.md#revisiting-recovery) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/revisiting-recovery.md) (2017)

## Concepts

[Local knowledge](../concepts/local-knowledge.md) · [Speculative replies](../concepts/speculative-replies.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Quorum intersection](../concepts/quorum-intersection.md) · [Causal paths](../concepts/causal-paths.md)

[Research question register](../data/leads.json)
