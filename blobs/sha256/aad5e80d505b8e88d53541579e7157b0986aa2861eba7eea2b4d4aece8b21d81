---
id: "execution-merging"
title: "Merging executions"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["byz-generals", "easy-proofs", "mergeable-executions", "two-step-bounds", "fast-smr", "adaptive-isolation"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: tentative.md }
  - { rel: related, target: submissions/82c90169.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: related, target: concepts/fault-sets.md }
  - { rel: related, target: concepts/event-order.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/hidden-slot.md }
  - { rel: related, target: concepts/branch-replay.md }
  - { rel: motivates, target: leads/observer-replay.md }
  - { rel: motivates, target: leads/omitted-peer-evidence.md }
  - { rel: motivates, target: leads/silent-witness.md }
  - { rel: motivates, target: leads/middle-branch.md }
  - { rel: related, target: negatives/predict-sixth.md }
---

# Merging executions

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Construct one execution that preserves specified observations from several others. Each delivery needs a compatible send. Each honest participant needs one legal history, and the chosen faulty identities stay fixed within that execution.

## Check the assumption

Which messages into the group must be replayed before the observer can return?

[Can one early acknowledgment wait for the evidence?](../tentative.md)

## Questions to investigate

- [Which event could let 6 distinguish the two histories?](../leads/observer-replay.md)
- [What evidence replaces the sixth peer’s response?](../leads/omitted-peer-evidence.md)
- [Can a single target finish after two exchanges if two other parties withhold?](../leads/silent-witness.md)
- [Can one recovery return be replayed on both sides?](../leads/middle-branch.md)

## Counterexamples and limits

- [One favorable prediction rarely covers all 21 runs](../negatives/predict-sixth.md)

## Submission studies

- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted

## Papers

- [The Byzantine Generals Problem](../papers.md#byz-generals) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/byz-generals.md) (1982)
- [Easy impossibility proofs for distributed consensus problems](../papers.md#easy-proofs) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/easy-proofs.md) (1986)
- [All Byzantine Agreement Problems Are Expensive](../papers.md#mergeable-executions) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/mergeable-executions.md) (2024)
- [Brief Announcement: Revisiting Lower Bounds for Two-Step Consensus](../papers.md#two-step-bounds) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/two-step-bounds.md) (2025)
- [Optimality and Trade-Offs in Fast BFT SMR](../papers.md#fast-smr) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fast-smr.md) (2026)

[All related entries in the concept index](../concepts.md#execution-merging)

## Nearby concepts

[Indistinguishable histories](../concepts/indistinguishability.md) · [Causal paths](../concepts/causal-paths.md) · [Possible fault sets](../concepts/fault-sets.md) · [Order of local events](../concepts/event-order.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Hidden proposal slot](../concepts/hidden-slot.md) · [Replaying one return](../concepts/branch-replay.md)
