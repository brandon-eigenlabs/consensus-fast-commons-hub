---
id: "branch-replay"
title: "Replaying one return"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["probabilistic-views", "adaptive-isolation"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: submissions/505094bd.md }
  - { rel: related, target: submissions/4629e43b.md }
  - { rel: related, target: submissions/01d52cd0.md }
  - { rel: related, target: submissions/1f095b44.md }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: related, target: concepts/indistinguishability.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/causal-paths.md }
  - { rel: motivates, target: leads/middle-branch.md }
---

# Replaying one return

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

Fix a finite history through a particular return. Reproducing it elsewhere requires compatible inputs, genuine sends, local choices and oracle replies along one path. This can suffice for an agreement counterexample. Equal probabilities of returning the same value require a separate comparison of the distributions.

## Questions to investigate

- [Can one recovery return be replayed on both sides?](../leads/middle-branch.md)

## Submission studies

- [505094bd · Defer a vote’s value and repair a possible disagreement](../submissions/505094bd.md) · rejected
- [4629e43b · Witness lets a designated voter check one report locally](../submissions/4629e43b.md) · rejected
- [01d52cd0 · Relay can stop after three compact acknowledgments](../submissions/01d52cd0.md) · accepted
- [1f095b44 · Two rosters for a hidden vote](../submissions/1f095b44.md) · accepted

## Papers

- [Probabilistic Indistinguishability and the Quality of Validity in Byzantine Agreement](../papers/probabilistic-views.md) (2022)
- [Asynchronous Byzantine Agreement with Subquadratic Communication](../papers/adaptive-isolation.md) (2020)

## Nearby concepts

[Merging executions](../concepts/execution-merging.md) · [Indistinguishable histories](../concepts/indistinguishability.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Causal paths](../concepts/causal-paths.md)
