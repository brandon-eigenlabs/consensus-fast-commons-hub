---
id: "probabilistic-liveness"
title: "Probabilistic liveness"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["flp", "approximate-coin", "shoup-smart-avss", "oblivious-coin", "revisiting-binary-consensus", "subcubic-coin", "round-rigid-verification", "binding-crusader", "random-asynchrony", "finite-counter-verification", "suredistrib", "ocior", "ocioracool", "network-agnostic-validity", "adaptive-mvba", "pullcast", "randomized-round-bound", "bolt-dumbo", "holistic-verification", "dumbo-mvba", "limited-exchange", "probabilistic-views"]
submissions: []
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: wave-assumptions.md }
  - { rel: related, target: submissions/b2902204.md }
  - { rel: related, target: submissions/7f439355.md }
  - { rel: related, target: submissions/53cca95d.md }
  - { rel: related, target: submissions/bc736549.md }
  - { rel: related, target: submissions/b8ab603b.md }
  - { rel: related, target: concepts/fallback.md }
  - { rel: related, target: concepts/common-coin.md }
  - { rel: related, target: concepts/lower-bounds.md }
  - { rel: related, target: concepts/network-assumptions.md }
  - { rel: related, target: concepts/sampling-risk.md }
  - { rel: related, target: concepts/protocol-refinement.md }
  - { rel: related, target: concepts/execution-merging.md }
  - { rel: related, target: concepts/validation-spread.md }
  - { rel: related, target: concepts/decision-dependent-communication.md }
  - { rel: related, target: concepts/branch-replay.md }
  - { rel: motivates, target: leads/delay-reveal.md }
  - { rel: motivates, target: leads/one-extra-event.md }
  - { rel: motivates, target: leads/binding-prefix.md }
  - { rel: motivates, target: leads/pace-counterfactual.md }
  - { rel: motivates, target: leads/sampling-guard.md }
  - { rel: motivates, target: leads/missing-voter.md }
  - { rel: motivates, target: leads/local-commit.md }
  - { rel: motivates, target: leads/observer-replay.md }
  - { rel: motivates, target: leads/wait-for-validation.md }
  - { rel: motivates, target: leads/send-after-return.md }
  - { rel: motivates, target: leads/middle-branch.md }
  - { rel: related, target: negatives/uncorrected-switch.md }
  - { rel: related, target: negatives/missing-validation.md }
  - { rel: related, target: negatives/delayed-vote.md }
---

# Probabilistic liveness

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

For every positive rational error tolerance, the contract provides a finite logical horizon within which return probability reaches one minus that tolerance after honest proposals, under the stated fairness and propagation hypotheses. The horizon may depend on the execution and tolerance. A simulator timeout would answer a different question.

## Check the assumption

Can a fair execution produce a finite supported return even when there is no common deadline?

[Model checks for the two-wave and three-wave arguments](../wave-assumptions.md)

## Questions to investigate

- [What work can precede reconstruction?](../leads/delay-reveal.md)
- [How much can a delayed close save?](../leads/one-extra-event.md)
- [At which event does a single recovery value become inevitable?](../leads/binding-prefix.md)
- [Does a pacing rule still recover if useful arrival orders disappear?](../leads/pace-counterfactual.md)

[All related entries in the concept index](../concepts.md#probabilistic-liveness)

## Counterexamples and limits

- [An old vote may outlive a fast return](../negatives/uncorrected-switch.md)
- [A unique possibility need not have an honest validator](../negatives/missing-validation.md)
- [Reports of silence do not make the missing voter an objector](../negatives/delayed-vote.md)

## Submission studies

- [b2902204 · Start secret sharing while proposals travel](../submissions/b2902204.md) · accepted
- [7f439355 · Combine the first input with its sender’s early vote](../submissions/7f439355.md) · accepted
- [53cca95d · Send candidate hints before the row is due](../submissions/53cca95d.md) · accepted
- [bc736549 · Open fallback after a bounded vote-quorum window](../submissions/bc736549.md) · accepted
- [b8ab603b · Run a binary agreement instance per proposal](../submissions/b8ab603b.md) · rejected

## Papers

- [Impossibility of Distributed Consensus with One Faulty Process](../papers.md#flp) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/flp.md) (1985)
- [Distributed Randomness from Approximate Agreement](../papers.md#approximate-coin) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/approximate-coin.md) (2022)
- [Lightweight Asynchronous Verifiable Secret Sharing with Optimal Resilience](../papers.md#shoup-smart-avss) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/shoup-smart-avss.md) (2024)
- [Concurrent Asynchronous Byzantine Agreement in Expected-Constant Rounds, Revisited](../papers.md#oblivious-coin) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/oblivious-coin.md) (2023)
- [Brief Announcement: Revisiting Signature-Free Asynchronous Byzantine Consensus](../papers.md#revisiting-binary-consensus) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/revisiting-binary-consensus.md) (2021)

[All related entries in the concept index](../concepts.md#probabilistic-liveness)

## Nearby concepts

[Fallback and locks](../concepts/fallback.md) · [Common randomness](../concepts/common-coin.md) · [Lower bounds](../concepts/lower-bounds.md) · [Network assumptions](../concepts/network-assumptions.md) · [Sampling risk](../concepts/sampling-risk.md) · [Protocol refinement](../concepts/protocol-refinement.md) · [Merging executions](../concepts/execution-merging.md) · [Eventual spread of validation](../concepts/validation-spread.md) · [How a decision changes later messages](../concepts/decision-dependent-communication.md) · [Replaying one return](../concepts/branch-replay.md)
