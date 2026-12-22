---
id: "fallback"
title: "Fallback and locks"
role: concept
status: verified
licence: LicenseRef-No-Additional-Grant
cites: ["das-setup-free", "canetti-rabin", "flp", "fin", "round-rigid-verification", "binding-crusader", "connected-consensus", "abel", "random-asynchrony", "revisiting-recovery", "thelma", "ditto", "chitu", "suredistrib", "ocioracool", "bosco", "asymmetric-trust", "pbft-recovery", "asymmetric-bosco", "fast-tendermint", "quorum-subsumption", "common-case", "uniform-adopt-commit", "signature-free-simplex", "it-hotstuff", "bolt-dumbo", "holistic-verification", "abstract-bft", "flutter"]
submissions: []
report-sections: ["related experiments-recovery.md#part-recovery"]
relations:
  - { rel: derives-from, target: concepts.md }
  - { rel: related, target: experiments-recovery.md }
  - { rel: related, target: submissions/8621379f.md }
  - { rel: related, target: submissions/5f1975e5.md }
  - { rel: related, target: submissions/fd274d59.md }
  - { rel: related, target: submissions/82c90169.md }
  - { rel: related, target: submissions/bbb5a798.md }
  - { rel: related, target: submissions/e4fae483.md }
  - { rel: related, target: submissions/3fda565a.md }
  - { rel: related, target: submissions/68086856.md }
  - { rel: related, target: submissions/4c5900eb.md }
  - { rel: related, target: submissions/dd15b619.md }
  - { rel: related, target: submissions/bc736549.md }
  - { rel: related, target: submissions/f131b751.md }
  - { rel: related, target: submissions/202ff223.md }
  - { rel: related, target: submissions/daaccf94.md }
  - { rel: related, target: submissions/523e8033.md }
  - { rel: related, target: submissions/e4e7985f.md }
  - { rel: related, target: concepts/fast-path.md }
  - { rel: related, target: concepts/probabilistic-liveness.md }
  - { rel: related, target: concepts/quorum-certificates.md }
  - { rel: related, target: concepts/timing-margin.md }
  - { rel: related, target: concepts/recovery-evidence.md }
  - { rel: related, target: concepts/adoption.md }
  - { rel: related, target: concepts/retained-evidence.md }
  - { rel: motivates, target: leads/commit-bridge.md }
  - { rel: motivates, target: leads/pending-nomination.md }
  - { rel: motivates, target: leads/binding-prefix.md }
  - { rel: motivates, target: leads/pace-counterfactual.md }
  - { rel: motivates, target: leads/trailer-window.md }
  - { rel: motivates, target: leads/provisional-recovery.md }
  - { rel: motivates, target: leads/priority-coverage.md }
  - { rel: motivates, target: leads/late-positive.md }
---

# Fallback and locks

[Home](../README.md) · [Contract](../overview/00-contract-and-thresholds.md) · [Frontier](../overview/01-frontier-chronicle.md) · [Evidence](../COMMONS.md)

If optimistic voting stalls, participants move into a path with a general termination proof. A decision made by one honest node just before this transition constrains every outcome still possible after the transition. Test the case where only one receiver saw enough votes.

## Check the assumption

What will an honest voter propose if a peer already returned and the remaining witnesses disagree?

[What recovery must remember](../experiments-recovery.md#part-recovery)

## Questions to investigate

- [Can an early decision survive a partial view?](../leads/commit-bridge.md)
- [Would retaining an unresolved nomination save a full vote?](../leads/pending-nomination.md)
- [At which event does a single recovery value become inevitable?](../leads/binding-prefix.md)
- [Does a pacing rule still recover if useful arrival orders disappear?](../leads/pace-counterfactual.md)

[All related entries in the concept index](../concepts.md#fallback)

## Submission studies

- [8621379f · Choose a supported value in round zero](../submissions/8621379f.md) · accepted
- [5f1975e5 · Decide on unanimous direct votes](../submissions/5f1975e5.md) · accepted
- [fd274d59 · Lock a candidate before reliable broadcast](../submissions/fd274d59.md) · accepted
- [82c90169 · Decide inside a group when peers are silent](../submissions/82c90169.md) · accepted
- [bbb5a798 · Keep two honest lists and send shorter rows](../submissions/bbb5a798.md) · accepted

[All related entries in the concept index](../concepts.md#fallback)

## Papers

- [Asynchronous Consensus without Trusted Setup or Public-Key Cryptography](../papers.md#das-setup-free) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/das-setup-free.md) (2024)
- [Fast Asynchronous Byzantine Agreement with Optimal Resilience](../papers.md#canetti-rabin) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/canetti-rabin.md) (1993)
- [Impossibility of Distributed Consensus with One Faulty Process](../papers.md#flp) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/flp.md) (1985)
- [FIN: Practical Signature-Free Asynchronous Common Subset in Constant Time](../papers.md#fin) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/fin.md) (2023)
- [Verification of Randomized Consensus Algorithms Under Round-Rigid Adversaries](../papers.md#round-rigid-verification) · [Earlier note](https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/9b80fcafcded462e7a1e9a39b786ff2a70704a46/papers/round-rigid-verification.md) (2019)

[All related entries in the concept index](../concepts.md#fallback)

## Nearby concepts

[Optimistic decisions](../concepts/fast-path.md) · [Probabilistic liveness](../concepts/probabilistic-liveness.md) · [Decision evidence](../concepts/quorum-certificates.md) · [Timing margin](../concepts/timing-margin.md) · [Evidence carried into recovery](../concepts/recovery-evidence.md) · [Adopting a preference](../concepts/adoption.md) · [Retaining evidence across stages](../concepts/retained-evidence.md)
